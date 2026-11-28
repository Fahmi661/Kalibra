'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import PageContainer from '@/components/layout/page-container';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Icons } from '@/components/icons';
import { DAFTAR_GEDUNG, DAFTAR_KATEGORI, GedungKampus, KategoriLaporan } from '@/lib/mock/unj-fix';
import { toast } from 'sonner';
import { sanitizeInput } from '@/lib/security';

type Prioritas = 'Rendah' | 'Sedang' | 'Tinggi' | 'Darurat';

const DAFTAR_PRIORITAS: { value: Prioritas; label: string; color: string; desc: string }[] = [
  { value: 'Rendah', label: 'Rendah', color: 'bg-emerald-500', desc: 'Tidak mendesak, penanganan berkala' },
  { value: 'Sedang', label: 'Sedang', color: 'bg-amber-500', desc: 'Kendala operasional non-kritis' },
  { value: 'Tinggi', label: 'Tinggi', color: 'bg-orange-500', desc: 'Mengganggu kegiatan belajar mengajar' },
  { value: 'Darurat', label: 'Darurat', color: 'bg-red-500', desc: 'Bahaya keselamatan / operasional lumpuh' }
];

export default function BuatLaporanPage() {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);

  const [judul, setJudul] = React.useState('');
  const [kategori, setKategori] = React.useState<KategoriLaporan>('Listrik');
  const [gedung, setGedung] = React.useState<GedungKampus>('Dewi Sartika');
  const [ruang, setRuang] = React.useState('');
  const [lantai, setLantai] = React.useState('');
  const [deskripsi, setDeskripsi] = React.useState('');
  const [prioritas, setPrioritas] = React.useState<Prioritas>('Sedang');
  const [fileName, setFileName] = React.useState<string | null>(null);

  const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
  const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // 1. Validasi Batas Ukuran File (Maksimal 5MB)
    if (file.size > MAX_FILE_SIZE) {
      toast.error('Ukuran berkas melebihi batas maksimal 5MB.');
      e.target.value = '';
      setFileName(null);
      return;
    }

    // 2. Validasi Format Ekstensi / MIME Type
    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      toast.error('Format berkas tidak diizinkan. Harap unggah foto berekstensi JPG, PNG, atau WebP.');
      e.target.value = '';
      setFileName(null);
      return;
    }

    // 3. Sanitasi nama berkas terhadap path traversal & karakter berbahaya
    const safeName = sanitizeInput(file.name.replace(/[^a-zA-Z0-9._-]/g, '_'));
    setFileName(safeName);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const cleanJudul = sanitizeInput(judul);
    const cleanRuang = sanitizeInput(ruang);
    const cleanDeskripsi = sanitizeInput(deskripsi);

    if (!cleanJudul.trim() || !cleanRuang.trim() || !cleanDeskripsi.trim()) {
      toast.error('Harap lengkapi judul, ruangan, dan deskripsi kerusakan.');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      toast.success('Laporan berhasil dikirim! Tim teknisi BPU akan segera menindaklanjuti.');
      router.push('/pelapor/riwayat');
    }, 800);
  };

  return (
    <PageContainer>
      <div className='flex flex-1 flex-col space-y-6'>
        {/* Page Header */}
        <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
          <div>
            <h2 className='text-2xl font-bold tracking-tight'>Buat Laporan Kerusakan</h2>
            <p className='text-muted-foreground text-sm'>
              Sampaikan laporan kendala atau kerusakan fasilitas kampus UNJ kepada tim teknisi BPU.
            </p>
          </div>
          <Badge variant='outline' className='w-fit text-xs gap-1.5'>
            <span className='size-2 rounded-full bg-emerald-500' />
            Formulir Aktif
          </Badge>
        </div>

        {/* Main 2-Column Layout */}
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
          {/* LEFT: Main Form — spans 2 cols on lg */}
          <div className='lg:col-span-2'>
            <Card>
              <form onSubmit={handleSubmit}>
                <CardHeader>
                  <CardTitle className='text-base font-semibold'>Formulir Pengaduan Fasilitas</CardTitle>
                  <CardDescription className='text-xs'>
                    Isi rincian lokasi dan deskripsi kendala dengan jelas agar teknisi dapat menindaklanjuti secara presisi.
                  </CardDescription>
                </CardHeader>

                <CardContent className='space-y-6'>
                  {/* Section 1: Informasi Masalah */}
                  <div className='space-y-4'>
                    <div className='flex items-center gap-2 text-sm font-medium text-foreground'>
                      <div className='flex items-center justify-center size-6 rounded-md bg-primary/10 text-primary'>
                        <Icons.info className='size-3.5' />
                      </div>
                      Informasi Masalah
                    </div>

                    <div className='space-y-1.5'>
                      <Label htmlFor='judul'>
                        Judul Masalah / Kerusakan <span className='text-destructive'>*</span>
                      </Label>
                      <Input
                        id='judul'
                        placeholder='contoh: Lampu Ruang Kelas 302 Mati Total'
                        value={judul}
                        onChange={(e) => setJudul(e.target.value)}
                        disabled={loading}
                        required
                      />
                    </div>

                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                      <div className='space-y-1.5'>
                        <Label htmlFor='kategori'>
                          Kategori Kerusakan <span className='text-destructive'>*</span>
                        </Label>
                        <NativeSelect
                          id='kategori'
                          className='w-full'
                          value={kategori}
                          onChange={(e) => setKategori(e.target.value as KategoriLaporan)}
                          disabled={loading}
                        >
                          {DAFTAR_KATEGORI.map((kat) => (
                            <NativeSelectOption key={kat} value={kat}>
                              {kat}
                            </NativeSelectOption>
                          ))}
                        </NativeSelect>
                      </div>

                      <div className='space-y-1.5'>
                        <Label htmlFor='prioritas'>
                          Tingkat Urgensi <span className='text-destructive'>*</span>
                        </Label>
                        <NativeSelect
                          id='prioritas'
                          className='w-full'
                          value={prioritas}
                          onChange={(e) => setPrioritas(e.target.value as Prioritas)}
                          disabled={loading}
                        >
                          {DAFTAR_PRIORITAS.map((p) => (
                            <NativeSelectOption key={p.value} value={p.value}>
                              {p.label} — {p.desc}
                            </NativeSelectOption>
                          ))}
                        </NativeSelect>
                        <div className='flex items-center gap-1.5 mt-1'>
                          <span className={`size-2 rounded-full ${DAFTAR_PRIORITAS.find(p => p.value === prioritas)?.color}`} />
                          <span className='text-[11px] text-muted-foreground'>
                            {DAFTAR_PRIORITAS.find(p => p.value === prioritas)?.desc}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Separator */}
                  <div className='border-t' />

                  {/* Section 2: Lokasi */}
                  <div className='space-y-4'>
                    <div className='flex items-center gap-2 text-sm font-medium text-foreground'>
                      <div className='flex items-center justify-center size-6 rounded-md bg-primary/10 text-primary'>
                        <Icons.mapPin className='size-3.5' />
                      </div>
                      Detail Lokasi
                    </div>

                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                      <div className='space-y-1.5'>
                        <Label htmlFor='gedung'>
                          Gedung Kampus <span className='text-destructive'>*</span>
                        </Label>
                        <NativeSelect
                          id='gedung'
                          className='w-full'
                          value={gedung}
                          onChange={(e) => setGedung(e.target.value as GedungKampus)}
                          disabled={loading}
                        >
                          {DAFTAR_GEDUNG.map((gd) => (
                            <NativeSelectOption key={gd} value={gd}>
                              Gedung {gd}
                            </NativeSelectOption>
                          ))}
                        </NativeSelect>
                      </div>

                      <div className='space-y-1.5'>
                        <Label htmlFor='lantai'>
                          Lantai
                        </Label>
                        <NativeSelect
                          id='lantai'
                          className='w-full'
                          value={lantai}
                          onChange={(e) => setLantai(e.target.value)}
                          disabled={loading}
                        >
                          <NativeSelectOption value=''>Pilih Lantai</NativeSelectOption>
                          <NativeSelectOption value='Basement'>Basement</NativeSelectOption>
                          <NativeSelectOption value='Lantai 1'>Lantai 1</NativeSelectOption>
                          <NativeSelectOption value='Lantai 2'>Lantai 2</NativeSelectOption>
                          <NativeSelectOption value='Lantai 3'>Lantai 3</NativeSelectOption>
                          <NativeSelectOption value='Lantai 4'>Lantai 4</NativeSelectOption>
                          <NativeSelectOption value='Lantai 5'>Lantai 5</NativeSelectOption>
                          <NativeSelectOption value='Rooftop'>Rooftop</NativeSelectOption>
                          <NativeSelectOption value='Area Luar'>Area Luar</NativeSelectOption>
                        </NativeSelect>
                      </div>
                    </div>

                    <div className='space-y-1.5'>
                      <Label htmlFor='ruang'>
                        Ruangan / Titik Lokasi Spesifik <span className='text-destructive'>*</span>
                      </Label>
                      <Input
                        id='ruang'
                        placeholder='contoh: Ruang Kuliah 405, Sayap Kiri, dekat jendela'
                        value={ruang}
                        onChange={(e) => setRuang(e.target.value)}
                        disabled={loading}
                        required
                      />
                    </div>
                  </div>

                  {/* Separator */}
                  <div className='border-t' />

                  {/* Section 3: Deskripsi & Lampiran */}
                  <div className='space-y-4'>
                    <div className='flex items-center gap-2 text-sm font-medium text-foreground'>
                      <div className='flex items-center justify-center size-6 rounded-md bg-primary/10 text-primary'>
                        <Icons.page className='size-3.5' />
                      </div>
                      Deskripsi & Lampiran
                    </div>

                    <div className='space-y-1.5'>
                      <Label htmlFor='deskripsi'>
                        Deskripsi Lengkap Kerusakan <span className='text-destructive'>*</span>
                      </Label>
                      <Textarea
                        id='deskripsi'
                        rows={5}
                        placeholder='Jelaskan secara detail kondisi kerusakan, suara, bau, atau tanda-tanda kerusakan lainnya...'
                        value={deskripsi}
                        onChange={(e) => setDeskripsi(e.target.value)}
                        disabled={loading}
                        required
                      />
                      <p className='text-[11px] text-muted-foreground'>
                        Semakin detail deskripsi, semakin cepat teknisi mempersiapkan alat dan material yang tepat.
                      </p>
                    </div>

                    <div className='space-y-1.5'>
                      <Label htmlFor='foto'>Foto Dokumentasi (Opsional)</Label>
                      <div className='rounded-lg border-2 border-dashed p-6 text-center hover:bg-muted/30 hover:border-primary/30 transition-all duration-200'>
                        <Input
                          id='foto'
                          type='file'
                          accept='image/*'
                          className='hidden'
                          onChange={handleFileChange}
                          disabled={loading}
                        />
                        <label htmlFor='foto' className='cursor-pointer flex flex-col items-center gap-2'>
                          {fileName ? (
                            <>
                              <div className='flex items-center justify-center size-10 rounded-full bg-emerald-500/10'>
                                <Icons.check className='size-5 text-emerald-600' />
                              </div>
                              <span className='text-sm font-medium text-foreground'>{fileName}</span>
                              <span className='text-[11px] text-muted-foreground'>
                                Klik untuk mengganti berkas
                              </span>
                            </>
                          ) : (
                            <>
                              <div className='flex items-center justify-center size-10 rounded-full bg-muted'>
                                <Icons.upload className='size-5 text-muted-foreground' />
                              </div>
                              <span className='text-sm font-medium text-foreground'>
                                Klik untuk memilih foto pendukung
                              </span>
                              <span className='text-[11px] text-muted-foreground'>
                                Format JPG, PNG — Maksimal 5MB per file
                              </span>
                            </>
                          )}
                        </label>
                      </div>
                    </div>
                  </div>
                </CardContent>

                <CardFooter className='flex justify-between items-center gap-2 border-t pt-4'>
                  <p className='text-[11px] text-muted-foreground hidden sm:block'>
                    <span className='text-destructive'>*</span> Wajib diisi
                  </p>
                  <div className='flex gap-2'>
                    <Button
                      type='button'
                      variant='outline'
                      size='sm'
                      render={<Link href='/pelapor/dashboard' aria-label='Batal' />}
                      disabled={loading}
                    >
                      Batal
                    </Button>
                    <Button type='submit' size='sm' disabled={loading}>
                      {loading ? (
                        <>
                          <Icons.spinner className='mr-1.5 size-3.5 animate-spin' />
                          Mengirim...
                        </>
                      ) : (
                        <>
                          <Icons.send className='mr-1.5 size-3.5' />
                          Kirim Laporan
                        </>
                      )}
                    </Button>
                  </div>
                </CardFooter>
              </form>
            </Card>
          </div>

          {/* RIGHT: Info Sidebar */}
          <div className='space-y-4'>
            {/* Tips Card */}
            <Card>
              <CardHeader className='pb-3'>
                <CardTitle className='text-sm font-semibold flex items-center gap-2'>
                  <Icons.info className='size-4 text-primary' />
                  Tips Pelaporan Efektif
                </CardTitle>
              </CardHeader>
              <CardContent className='space-y-3 text-xs text-muted-foreground'>
                <div className='flex gap-2'>
                  <span className='flex items-center justify-center size-5 shrink-0 rounded-full bg-primary/10 text-primary text-[10px] font-bold'>1</span>
                  <span>Tulis judul yang <span className='text-foreground font-medium'>singkat dan jelas</span>, menggambarkan masalah utama.</span>
                </div>
                <div className='flex gap-2'>
                  <span className='flex items-center justify-center size-5 shrink-0 rounded-full bg-primary/10 text-primary text-[10px] font-bold'>2</span>
                  <span>Pilih <span className='text-foreground font-medium'>kategori yang tepat</span> agar laporan langsung diarahkan ke teknisi yang sesuai.</span>
                </div>
                <div className='flex gap-2'>
                  <span className='flex items-center justify-center size-5 shrink-0 rounded-full bg-primary/10 text-primary text-[10px] font-bold'>3</span>
                  <span>Cantumkan <span className='text-foreground font-medium'>lokasi spesifik</span> (gedung, lantai, nomor ruangan, dekat objek tertentu).</span>
                </div>
                <div className='flex gap-2'>
                  <span className='flex items-center justify-center size-5 shrink-0 rounded-full bg-primary/10 text-primary text-[10px] font-bold'>4</span>
                  <span>Deskripsikan <span className='text-foreground font-medium'>gejala kerusakan</span>: suara, bau, warna, kondisi fisik.</span>
                </div>
                <div className='flex gap-2'>
                  <span className='flex items-center justify-center size-5 shrink-0 rounded-full bg-primary/10 text-primary text-[10px] font-bold'>5</span>
                  <span>Lampirkan <span className='text-foreground font-medium'>foto</span> jika memungkinkan untuk mempercepat diagnosa.</span>
                </div>
              </CardContent>
            </Card>

            {/* Prioritas Legend */}
            <Card>
              <CardHeader className='pb-3'>
                <CardTitle className='text-sm font-semibold flex items-center gap-2'>
                  <Icons.warning className='size-4 text-amber-500' />
                  Panduan Tingkat Urgensi
                </CardTitle>
              </CardHeader>
              <CardContent className='space-y-2.5'>
                {DAFTAR_PRIORITAS.map((p) => (
                  <div key={p.value} className='flex items-start gap-2.5'>
                    <span className={`size-2.5 mt-1 shrink-0 rounded-full ${p.color}`} />
                    <div>
                      <p className='text-xs font-medium text-foreground'>{p.label}</p>
                      <p className='text-[11px] text-muted-foreground'>{p.desc}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
