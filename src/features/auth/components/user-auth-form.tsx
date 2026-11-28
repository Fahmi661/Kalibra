'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useTransition, useEffect, useRef } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { LoadingButton } from '@/components/ui/loading-button';
import { FieldGroup, Field, FieldLabel, FieldError } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Icons } from '@/components/icons';
import { sanitizeInput, authRateLimiter } from '@/lib/security';
import { APP_NAME } from '@/lib/brand';
import { cn } from '@/lib/utils';
import { lookupPDDiktiMahasiswa } from '@/lib/pddikti';

function getInitials(name: string): string {
  if (!name) return 'UNJ';
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'UNJ';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

interface IdentityCheckResult {
  terdaftar: boolean;
  jenis?: string;
  nama?: string;
  nama_prodi?: string;
  fakultas?: string;
  pddikti_found?: boolean;
}

export default function UserAuthForm({ previewMode = false }: { previewMode?: boolean }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams.get('redirect');

  const [loading, startTransition] = useTransition();
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const [codeError, setCodeError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [lockoutSeconds, setLockoutSeconds] = useState(() => {
    return authRateLimiter.isLocked().remainingSeconds;
  });

  const [identityResult, setIdentityResult] = useState<IdentityCheckResult | null>(null);
  const [isCheckingIdentity, setIsCheckingIdentity] = useState(false);
  const [identityFormatError, setIdentityFormatError] = useState<string | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Monitor status lockout anti-brute-force
  useEffect(() => {
    if (lockoutSeconds <= 0) return;
    const timer = setInterval(() => {
      const current = authRateLimiter.isLocked();
      if (current.locked) {
        setLockoutSeconds(current.remainingSeconds);
      } else {
        setLockoutSeconds(0);
        clearInterval(timer);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [lockoutSeconds]);

  // Cek nomor ke endpoint /api/auth/cek-identitas hanya saat 10 atau 16 digit
  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value;
    setCode(rawVal);
    setCodeError('');
    setIdentityFormatError(null);

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }

    const trimmed = rawVal.trim();

    // Hanya panggil API jika tepat 10 atau 16 digit
    if (trimmed.length !== 10 && trimmed.length !== 16) {
      setIdentityResult(null);
      setIsCheckingIdentity(false);
      return;
    }

    setIsCheckingIdentity(true);
    debounceTimerRef.current = setTimeout(async () => {
      const controller = new AbortController();
      abortControllerRef.current = controller;

      try {
        const res = await fetch(`/api/auth/cek-identitas?nomor=${encodeURIComponent(trimmed)}`, {
          signal: controller.signal
        });

        if (controller.signal.aborted) return;

        const data = await res.json().catch(() => ({}));
        if (controller.signal.aborted) return;
        setIsCheckingIdentity(false);

        if (!res.ok) {
          setIdentityResult(null);
          setIdentityFormatError(data.alasan || 'Format nomor tidak valid.');
          return;
        }

        if (data.ok) {
          setIdentityFormatError(null);
          if (data.terdaftar) {
            setIdentityResult({
              terdaftar: true,
              jenis: data.jenis,
              nama: data.nama,
              nama_prodi: data.nama_prodi
            });
          } else if (data.nama) {
            setIdentityResult({
              terdaftar: false,
              pddikti_found: true,
              jenis: data.jenis || 'NIM',
              nama: data.nama,
              nama_prodi: data.nama_prodi,
              fakultas: data.fakultas
            });
          } else if (trimmed.length === 10) {
            // Client-side fallback: panggil PDDikti langsung dari browser jika endpoint internal belum mengembalikan nama
            try {
              const student = await lookupPDDiktiMahasiswa(trimmed);
              if (student && !controller.signal.aborted) {
                setIdentityResult({
                  terdaftar: false,
                  pddikti_found: true,
                  jenis: 'NIM',
                  nama: student.nama,
                  nama_prodi: student.nama_prodi,
                  fakultas: student.fakultas
                });
                return;
              }
            } catch {
              // Abaikan
            }
            if (!controller.signal.aborted) {
              setIdentityResult({
                terdaftar: false
              });
            }
          } else {
            setIdentityResult({
              terdaftar: false
            });
          }
        }
      } catch (err: any) {
        if (err.name === 'AbortError') return;
        setIsCheckingIdentity(false);
        setIdentityResult(null);
        setIdentityFormatError('Terjadi gangguan saat memeriksa nomor identitas.');
      }
    }, 400);
  };

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCodeError('');
    setPasswordError('');

    // 1. Cek proteksi brute force rate limiting
    const lockStatus = authRateLimiter.isLocked();
    if (lockStatus.locked) {
      setLockoutSeconds(lockStatus.remainingSeconds);
      toast.error(
        `Terlalu banyak percobaan gagal. Akses dikunci sementara selama ${lockStatus.remainingSeconds} detik demi keamanan.`
      );
      return;
    }

    // 2. Sanitasi input terhadap serangan XSS dan null-byte
    const cleanCode = sanitizeInput(code).trim();
    const cleanPassword = sanitizeInput(password);

    if (cleanCode.length === 0) {
      setCodeError('Email atau nomor identitas (NIM/NIDN/NUPTK) wajib diisi.');
      return;
    }

    if (cleanPassword.length === 0) {
      setPasswordError('Kata sandi wajib diisi.');
      return;
    }

    // 3. Alur Login Standar
    startTransition(async () => {
      try {
        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            identifier: cleanCode,
            password: cleanPassword,
            rememberMe
          })
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok || data.status !== 'success') {
          const errMsg = data.message || 'Email/NIM/NIDN/NUPTK atau password salah.';
          setCodeError(errMsg);
          toast.error(errMsg);
          if (response.status === 423) {
            setLockoutSeconds(900);
          }
          return;
        }

        toast.success('Login berhasil!');
        let destination = data.data.destination || '/pelapor/dashboard';
        if (redirectTarget && !data.data.must_change_password) {
          const userRole = data.data.user?.role;
          const isTargetValidForRole =
            (userRole === 'pelapor' && redirectTarget.startsWith('/pelapor')) ||
            (userRole === 'teknisi' && redirectTarget.startsWith('/teknisi')) ||
            (userRole === 'pimpinan' && redirectTarget.startsWith('/pimpinan')) ||
            (userRole === 'super_admin' &&
              (redirectTarget.startsWith('/dashboard') || redirectTarget.startsWith('/admin')));
          if (isTargetValidForRole) {
            destination = redirectTarget;
          }
        }
        if (typeof window !== 'undefined') {
          window.location.assign(destination);
        } else {
          router.push(destination);
          router.refresh();
        }
      } catch {
        setCodeError('Terjadi kesalahan jaringan saat memproses login.');
        toast.error('Terjadi kesalahan jaringan saat memproses login.');
      }
    });
  }

  const isFormLocked = lockoutSeconds > 0;

  return (
    <form className='w-full space-y-3' onSubmit={handleSubmit}>
      {isFormLocked && (
        <div className='p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs font-medium'>
          Peringatan Keamanan: Terlalu banyak percobaan login gagal. Mohon tunggu{' '}
          <span className='font-bold tabular-nums'>{lockoutSeconds}</span> detik sebelum mencoba
          kembali.
        </div>
      )}

      <FieldGroup className='space-y-3'>
        <Field data-invalid={!!codeError || !!identityFormatError}>
          <FieldLabel htmlFor='code'>NIM / NIDN / NUPTK *</FieldLabel>
          <div className='relative'>
            <Input
              id='code'
              name='code'
              type='text'
              autoComplete='username'
              maxLength={30}
              placeholder='Masukkan 10 digit NIM/NIDN atau 16 digit NUPTK...'
              value={code}
              onChange={handleCodeChange}
              disabled={loading || isFormLocked}
              className={
                identityResult?.terdaftar
                  ? 'pr-9 border-emerald-500/50 focus-visible:ring-emerald-500/20'
                  : identityResult && !identityResult.terdaftar && identityResult.nama
                    ? 'pr-9 border-primary/50 focus-visible:ring-primary/20'
                    : identityFormatError
                      ? 'pr-9 border-destructive focus-visible:ring-destructive/20 text-destructive'
                      : isCheckingIdentity
                        ? 'pr-9'
                        : ''
              }
            />
            {isCheckingIdentity && (
              <div className='absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground'>
                <Icons.spinner className='size-4 animate-spin text-primary' />
              </div>
            )}
            {identityResult?.terdaftar && (
              <div className='absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-emerald-500'>
                <Icons.circleCheck className='size-4 text-emerald-500' />
              </div>
            )}
            {identityResult && !identityResult.terdaftar && identityResult.nama && (
              <div className='absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-primary'>
                <Icons.user className='size-4 text-primary' />
              </div>
            )}
          </div>

          {/* Pesan Kesalahan Format dari Server (Status 422) */}
          {identityFormatError && (
            <p className='text-xs font-medium text-destructive mt-1.5 flex items-center gap-1.5'>
              <Icons.warning className='size-3.5 shrink-0' />
              <span>{identityFormatError}</span>
            </p>
          )}

          {/* KASUS A: Nomor Terdaftar di Database (terdaftar: true) */}
          {/* Desain kartu identitas yang sama dan konsisten dengan kasus belum terdaftar */}
          {identityResult?.terdaftar && identityResult.nama && (
            <div className='mt-2.5 rounded-xl border border-border/80 bg-card/80 dark:bg-muted/30 p-3.5 text-left animate-in fade-in-50 slide-in-from-top-1 duration-200 space-y-2.5 shadow-xs'>
              {/* Header: Avatar, Nama Lengkap, Badge */}
              <div className='flex items-start gap-3'>
                <div className='relative shrink-0 mt-0.5'>
                  <div className='size-10 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-bold text-xs flex items-center justify-center border border-emerald-500/25 select-none'>
                    {getInitials(identityResult.nama)}
                  </div>
                  <span className='absolute -bottom-0.5 -right-0.5 size-3.5 rounded-full bg-emerald-600 border-2 border-background flex items-center justify-center text-white'>
                    <Icons.check className='size-2.5 stroke-[3]' />
                  </span>
                </div>

                <div className='min-w-0 flex-1'>
                  <div className='flex items-center gap-1.5 flex-wrap'>
                    <span className='font-semibold text-sm text-foreground leading-snug break-words'>
                      {identityResult.nama}
                    </span>
                    <span className='inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 select-none'>
                      Akun Terdaftar
                    </span>
                  </div>
                  <p className='text-xs text-muted-foreground mt-0.5 leading-normal break-words'>
                    {identityResult.nama_prodi || 'Civitas UNJ'}
                    {identityResult.fakultas ? ` • ${identityResult.fakultas}` : ''}
                  </p>
                </div>
              </div>

              {/* Catatan Status Terverifikasi */}
              <div className='rounded-lg bg-muted/60 px-3 py-2 text-xs leading-relaxed text-muted-foreground border border-border/50 flex items-start gap-2'>
                <Icons.circleCheck className='size-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5' />
                <span>
                  Akun sivitas aktif di sistem KALIBRA. Silakan masukkan kata sandi Anda di bawah
                  untuk masuk.
                </span>
              </div>
            </div>
          )}

          {codeError && <FieldError id='code-error'>{codeError}</FieldError>}
        </Field>

        {/* JIKA MAHASISWA DITEMUKAN DI PDDIKTI TAPI BELUM MEMILIKI AKUN */}
        {/* Solusi adaptif: Gantikan kolom kata sandi & tombol masuk dengan kartu pendaftaran terpadu */}
        {/* Tidak ada lagi 2 tombol bertumpuk dan tidak ada elemen bawah yang terdorong */}
        {identityResult && !identityResult.terdaftar && identityResult.nama ? (
          <div className='rounded-xl border border-border/80 bg-card/80 dark:bg-muted/30 p-4 text-left animate-in fade-in-50 slide-in-from-top-1 duration-200 space-y-3.5 shadow-xs'>
            {/* Header Identitas Mahasiswa */}
            <div className='flex items-start gap-3'>
              <div className='size-10 rounded-full bg-primary/10 text-primary font-bold text-xs flex items-center justify-center border border-primary/20 shrink-0 select-none mt-0.5'>
                {getInitials(identityResult.nama)}
              </div>
              <div className='min-w-0 flex-1'>
                <div className='flex items-center gap-1.5 flex-wrap'>
                  <span className='font-semibold text-sm text-foreground leading-snug break-words'>
                    {identityResult.nama}
                  </span>
                  <span className='inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30 select-none'>
                    Belum Terdaftar
                  </span>
                </div>
                <p className='text-xs text-muted-foreground mt-0.5 leading-normal break-words'>
                  {identityResult.nama_prodi || 'Mahasiswa UNJ'}
                  {identityResult.fakultas ? ` • ${identityResult.fakultas}` : ''}
                </p>
              </div>
            </div>

            {/* Informasi Status */}
            <div className='rounded-lg bg-muted/60 px-3 py-2 text-xs leading-relaxed text-muted-foreground border border-border/50 flex items-start gap-2'>
              <Icons.info className='size-4 text-primary shrink-0 mt-0.5' />
              <span>
                NIM Anda terverifikasi di PDDikti Kemdiktisaintek. Akun belum aktif di KALIBRA,
                silakan lakukan registrasi untuk membuat kata sandi Anda.
              </span>
            </div>

            {/* Tombol Tindakan Tunggal */}
            <Link
              href={`/register?nomor=${encodeURIComponent(code.trim())}&nama=${encodeURIComponent(identityResult.nama)}`}
              className='w-full inline-flex items-center justify-center rounded-lg text-xs font-semibold py-2.5 px-3 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-xs'
            >
              Daftar Akun Sekarang
            </Link>

            <div className='text-center pt-0.5'>
              <button
                type='button'
                onClick={() => {
                  setCode('');
                  setIdentityResult(null);
                  setIdentityFormatError(null);
                }}
                className='text-xs text-muted-foreground hover:text-foreground underline transition-colors'
              >
                Bukan Anda? Masukkan nomor lain
              </button>
            </div>
          </div>
        ) : identityResult &&
          !identityResult.terdaftar &&
          !identityResult.nama &&
          (code.trim().length === 10 || code.trim().length === 16) ? (
          /* JIKA NOMOR SAMA SEKALI TIDAK DITEMUKAN BAIK DI DB MAUPUN PDDIKTI */
          <div className='rounded-xl border border-border/80 bg-card/80 dark:bg-muted/30 p-4 text-left animate-in fade-in-50 slide-in-from-top-1 duration-200 space-y-3.5 shadow-xs'>
            <div className='flex items-start gap-3'>
              <div className='size-9 rounded-full bg-muted flex items-center justify-center shrink-0 text-muted-foreground mt-0.5'>
                <Icons.user className='size-4' />
              </div>
              <div className='min-w-0 flex-1'>
                <p className='text-sm font-semibold text-foreground leading-snug'>
                  Nomor Identitas Belum Terdaftar
                </p>
                <p className='text-xs text-muted-foreground mt-0.5 leading-normal'>
                  Nomor {code.trim()} tidak ditemukan di database akun maupun sistem PDDikti.
                </p>
              </div>
            </div>

            <Link
              href={`/register?nomor=${encodeURIComponent(code.trim())}`}
              className='w-full inline-flex items-center justify-center rounded-lg text-xs font-semibold py-2.5 px-3 bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border/60 transition-colors'
            >
              Daftar Akun Baru
            </Link>

            <div className='text-center pt-0.5'>
              <button
                type='button'
                onClick={() => {
                  setCode('');
                  setIdentityResult(null);
                  setIdentityFormatError(null);
                }}
                className='text-xs text-muted-foreground hover:text-foreground underline transition-colors'
              >
                Coba nomor lain
              </button>
            </div>
          </div>
        ) : (
          /* ALUR LOGIN STANDAR: Kolom Kata Sandi, Ingat Saya, dan Tombol Masuk */
          <>
            <Field data-invalid={!!passwordError}>
              <div className='flex items-center justify-between'>
                <FieldLabel htmlFor='password'>Kata Sandi *</FieldLabel>
                <Link
                  href='/lupa-kata-sandi'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-xs font-medium text-primary hover:underline'
                >
                  Lupa Kata Sandi?
                </Link>
              </div>
              <div className='relative'>
                <Input
                  id='password'
                  name='password'
                  type={showPassword ? 'text' : 'password'}
                  autoComplete='current-password'
                  maxLength={64}
                  placeholder='Masukkan kata sandi...'
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (passwordError) setPasswordError('');
                  }}
                  disabled={loading || isFormLocked}
                  className='pr-10'
                />
                <button
                  type='button'
                  onClick={() => setShowPassword((prev) => !prev)}
                  disabled={loading || isFormLocked}
                  aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                  className='absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1 transition-colors'
                >
                  {showPassword ? (
                    <Icons.eyeOff className='size-4' />
                  ) : (
                    <Icons.eye className='size-4' />
                  )}
                </button>
              </div>
              {passwordError && <FieldError id='password-error'>{passwordError}</FieldError>}
            </Field>

            {/* Checkbox Ingat Saya */}
            <div className='flex items-center justify-between text-xs pt-0.5'>
              <label
                htmlFor='remember-me'
                className='flex items-center gap-2 cursor-pointer select-none text-muted-foreground hover:text-foreground'
              >
                <Checkbox
                  id='remember-me'
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(!!checked)}
                  disabled={loading || isFormLocked}
                />
                <span>Ingat saya selama 30 hari</span>
              </label>
            </div>
          </>
        )}
      </FieldGroup>

      {/* Tombol Masuk Utama (Hanya aktif ketika dalam mode login kata sandi) */}
      {!(identityResult && !identityResult.terdaftar) && (
        <LoadingButton
          loading={loading}
          type='submit'
          disabled={isFormLocked || loading}
          className='mt-2 w-full font-semibold'
        >
          {isFormLocked ? `Terkunci (${lockoutSeconds}s)` : loading ? 'Memproses…' : 'Masuk'}
        </LoadingButton>
      )}
    </form>
  );
}
