'use client';

import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';
import { useEffect, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import * as Sentry from '@sentry/nextjs';

export default function UsersError({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  const retry = () => {
    startTransition(() => {
      router.refresh();
      reset();
    });
  };

  return (
    <div className='flex flex-1 flex-col items-center justify-center p-8 text-center'>
      <div className='bg-destructive/10 text-destructive mb-4 rounded-full p-3'>
        <Icons.warning className='h-8 w-8' />
      </div>
      <h2 className='text-lg font-semibold tracking-tight'>Gagal Memuat Data Sivitas & Teknisi</h2>
      <p className='text-muted-foreground mt-2 max-w-md text-sm'>
        Terjadi kendala saat memuat data akun pengguna ({error.message || 'Error tidak diketahui'}). Silakan coba muat ulang halaman.
      </p>
      <div className='mt-6 flex items-center gap-3'>
        <Button variant='default' onClick={retry} disabled={isPending}>
          {isPending ? (
            <>
              <Icons.spinner className='mr-2 h-4 w-4 animate-spin' />
              Memuat ulang...
            </>
          ) : (
            <>
              <Icons.refresh className='mr-2 h-4 w-4' />
              Coba Lagi
            </>
          )}
        </Button>
        <Button variant='outline' onClick={() => window.location.href = '/dashboard/users'}>
          Reset Filter & Halaman
        </Button>
      </div>
    </div>
  );
}

