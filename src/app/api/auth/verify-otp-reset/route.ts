export const runtime = 'nodejs';

import { NextResponse, NextRequest } from 'next/server';
import { prisma } from '@/lib/db';
import { hashPassword } from '@/lib/auth/crypto';
import { checkIpRateLimit, getClientIp } from '@/lib/auth/rate-limiter';
import { sanitizeInput } from '@/lib/security';

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const rateCheck = await checkIpRateLimit(ip);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { status: 'error', message: 'Terlalu banyak percobaan. Mohon tunggu beberapa saat.' },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const rawEmail = typeof body.email === 'string' ? body.email : '';
    const rawOtp = typeof body.otp === 'string' ? body.otp : '';
    const rawNomor = typeof body.nomor === 'string' ? body.nomor : '';
    const rawPassword = typeof body.password === 'string' ? body.password : '';
    const rawConfirm = typeof body.confirmPassword === 'string' ? body.confirmPassword : '';

    const email = sanitizeInput(rawEmail).trim().toLowerCase();
    const otp = sanitizeInput(rawOtp).trim();
    const nomor = sanitizeInput(rawNomor).trim();
    const password = sanitizeInput(rawPassword);
    const confirmPassword = sanitizeInput(rawConfirm);

    if (!email && !nomor) {
      return NextResponse.json(
        { status: 'error', message: 'Email atau nomor identitas wajib diisi.' },
        { status: 400 }
      );
    }

    if (!otp || otp.length !== 6) {
      return NextResponse.json(
        { status: 'error', message: 'Kode OTP 6 digit wajib diisi lengkap.' },
        { status: 400 }
      );
    }

    if (!password || password.length < 8) {
      return NextResponse.json(
        { status: 'error', message: 'Kata sandi baru minimal 8 karakter.' },
        { status: 400 }
      );
    }

    if (password !== confirmPassword) {
      return NextResponse.json(
        { status: 'error', message: 'Konfirmasi kata sandi tidak cocok.' },
        { status: 400 }
      );
    }

    const now = Date.now();

    // 1. Ekstrak digit NIM jika ada untuk verifikasi token yang fleksibel
    const nimMatch = (nomor || email).match(/\d{8,18}/);
    const extractedNim = nimMatch ? nimMatch[0] : null;

    const tokenSearchEmails = Array.from(
      new Set(
        [
          email,
          nomor,
          nomor ? `${nomor}@mhs.unj.ac.id` : null,
          nomor ? `${nomor}@unj.ac.id` : null,
          extractedNim ? `${extractedNim}@mhs.unj.ac.id` : null,
          extractedNim ? `${extractedNim}@unj.ac.id` : null
        ].filter(Boolean) as string[]
      )
    );

    // 2. Verifikasi kecocokan OTP di tabel database & pastikan belum expired
    const tokenRecord = await prisma.passwordResetToken.findFirst({
      where: {
        email: { in: tokenSearchEmails },
        otp_code: otp,
        expires_at: { gt: BigInt(now) }
      }
    });

    if (!tokenRecord) {
      return NextResponse.json(
        { status: 'error', message: 'Kode OTP salah atau sudah kedaluwarsa. Silakan minta kode baru.' },
        { status: 400 }
      );
    }

    // 3. Cari pengguna di tabel User berdasarkan email atau NIM
    const userSearchConditions: any[] = [
      { email },
      { nomor_identitas: email },
      { email: `${email}@mhs.unj.ac.id` },
      { email: `${email}@unj.ac.id` }
    ];

    if (extractedNim) {
      userSearchConditions.push(
        { nomor_identitas: extractedNim },
        { email: `${extractedNim}@mhs.unj.ac.id` },
        { email: `${extractedNim}@unj.ac.id` }
      );
    }

    const user = await prisma.user.findFirst({
      where: {
        OR: userSearchConditions
      }
    });

    // Proteksi Keamanan: Hanya akun terdaftar yang dapat mengubah kata sandi
    if (!user) {
      return NextResponse.json(
        {
          status: 'error',
          message:
            'Akun belum terdaftar di sistem KALIBRA. Silakan lakukan registrasi akun terlebih dahulu.'
        },
        { status: 400 }
      );
    }

    const newHash = await hashPassword(password);

    // 4. Perbarui kata sandi pengguna yang ditemukan
    await prisma.user.update({
      where: { id: user.id },
      data: {
        password_hash: newHash,
        email: email.includes('@') ? email : user.email,
        must_change_password: false,
        failed_login_count: 0,
        locked_until: null,
        updated_at: BigInt(now)
      }
    });



    // 5. Hapus token OTP dari database (one-time use agar tidak bisa dipakai ulang)
    await prisma.passwordResetToken.deleteMany({
      where: {
        email: { in: [...tokenSearchEmails, tokenRecord.email] }
      }
    });

    return NextResponse.json({
      status: 'success',
      message: 'Kata sandi berhasil diperbarui! Silakan masuk dengan kata sandi baru Anda.'
    });
  } catch (error: any) {
    console.error('[API_VERIFY_OTP_RESET_ERROR]:', error);
    return NextResponse.json(
      { status: 'error', message: 'Terjadi kesalahan sistem saat memperbarui kata sandi.' },
      { status: 500 }
    );
  }
}

