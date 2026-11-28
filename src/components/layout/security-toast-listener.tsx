'use client';

import { useEffect } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { toast } from 'sonner';

export function SecurityToastListener() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (searchParams.get('unauthorized') === '1') {
      toast.error(
        'Akses Dibatasi: Anda tidak memiliki izin untuk mengakses rute tersebut. Hak akses telah disesuaikan dengan peran resmi Anda.',
        {
          duration: 5000
        }
      );

      // Bersihkan param query tanpa reload halaman
      const newParams = new URLSearchParams(searchParams.toString());
      newParams.delete('unauthorized');
      const cleanUrl = newParams.toString() ? `${pathname}?${newParams.toString()}` : pathname;
      router.replace(cleanUrl);
    }
  }, [searchParams, router, pathname]);

  return null;
}

