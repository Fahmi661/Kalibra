'use client';

import { useRouter, usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  const router = useRouter();
  const pathname = usePathname();

  const handleGoHome = () => {
    if (pathname.startsWith('/pelapor')) {
      router.push('/pelapor/dashboard');
    } else if (pathname.startsWith('/teknisi')) {
      router.push('/teknisi/dashboard');
    } else if (pathname.startsWith('/pimpinan')) {
      router.push('/pimpinan/dashboard');
    } else if (pathname.startsWith('/dashboard') || pathname.startsWith('/admin')) {
      router.push('/dashboard/overview');
    } else {
      router.push('/');
    }
  };

  return (
    <div className='absolute top-1/2 left-1/2 mb-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center text-center'>
      <span className='from-foreground bg-linear-to-b to-transparent bg-clip-text text-[10rem] leading-none font-extrabold text-transparent'>
        404
      </span>
      <h2 className='font-heading my-2 text-2xl font-bold'>Halaman Tidak Ditemukan</h2>
      <p className='text-muted-foreground max-w-sm text-sm'>
        Halaman yang Anda tuju tidak tersedia atau Anda tidak memiliki akses ke alamat tersebut.
      </p>
      <div className='mt-8 flex justify-center gap-2'>
        <Button onClick={() => router.back()} variant='default' size='default'>
          Kembali
        </Button>
        <Button onClick={handleGoHome} variant='outline' size='default'>
          Ke Dashboard Utama
        </Button>
      </div>
    </div>
  );
}
