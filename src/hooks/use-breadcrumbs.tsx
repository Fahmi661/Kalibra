'use client';

import { usePathname } from 'next/navigation';
import { useMemo } from 'react';

type BreadcrumbItem = {
  title: string;
  link: string;
};

// This allows to add custom title as well
const routeMapping: Record<string, BreadcrumbItem[]> = {
  '/dashboard': [{ title: 'Dashboard', link: '/dashboard' }],
  '/dashboard/employee': [
    { title: 'Dashboard', link: '/dashboard' },
    { title: 'Employee', link: '/dashboard/employee' }
  ],
  '/dashboard/product': [
    { title: 'Dashboard', link: '/dashboard/overview' },
    { title: 'Laporan Fasilitas', link: '/dashboard/product' }
  ],
  '/dashboard/kepuasan': [
    { title: 'Dashboard', link: '/dashboard/overview' },
    { title: 'Kepuasan Pelanggan', link: '/dashboard/kepuasan' }
  ],
  '/dashboard/ai-chat': [
    { title: 'Dashboard', link: '/dashboard/overview' },
    { title: 'Helpdesk Layanan', link: '/dashboard/ai-chat' }
  ],
  '/dashboard/profil': [
    { title: 'Dashboard', link: '/dashboard/overview' },
    { title: 'Profil', link: '/dashboard/profil' }
  ],
  '/pelapor/dashboard': [{ title: 'Pelapor', link: '/pelapor/dashboard' }],
  '/pelapor/buat-laporan': [
    { title: 'Pelapor', link: '/pelapor/dashboard' },
    { title: 'Buat Laporan', link: '/pelapor/buat-laporan' }
  ],
  '/pelapor/riwayat': [
    { title: 'Pelapor', link: '/pelapor/dashboard' },
    { title: 'Riwayat Laporan', link: '/pelapor/riwayat' }
  ],
  '/pelapor/profil': [
    { title: 'Pelapor', link: '/pelapor/dashboard' },
    { title: 'Profil Saya', link: '/pelapor/profil' }
  ],
  '/pelapor/notifikasi': [
    { title: 'Pelapor', link: '/pelapor/dashboard' },
    { title: 'Notifikasi', link: '/pelapor/notifikasi' }
  ],
  '/pelapor/feedback': [
    { title: 'Pelapor', link: '/pelapor/dashboard' },
    { title: 'Feedback Layanan', link: '/pelapor/feedback' }
  ],
  '/pelapor/ai-chat': [
    { title: 'Pelapor', link: '/pelapor/dashboard' },
    { title: 'Helpdesk Layanan', link: '/pelapor/ai-chat' }
  ],
  '/teknisi/dashboard': [{ title: 'Teknisi', link: '/teknisi/dashboard' }],
  '/teknisi/tugas': [
    { title: 'Teknisi', link: '/teknisi/dashboard' },
    { title: 'Laporan Ditugaskan', link: '/teknisi/tugas' }
  ],
  '/teknisi/kanban': [
    { title: 'Teknisi', link: '/teknisi/dashboard' },
    { title: 'Papan Progres', link: '/teknisi/kanban' }
  ],
  '/teknisi/kepuasan': [
    { title: 'Teknisi', link: '/teknisi/dashboard' },
    { title: 'Kepuasan Pelanggan', link: '/teknisi/kepuasan' }
  ],
  '/teknisi/profil': [
    { title: 'Teknisi', link: '/teknisi/dashboard' },
    { title: 'Profil', link: '/teknisi/profil' }
  ],
  '/teknisi/notifikasi': [
    { title: 'Teknisi', link: '/teknisi/dashboard' },
    { title: 'Notifikasi', link: '/teknisi/notifikasi' }
  ],
  '/teknisi/ai-chat': [
    { title: 'Teknisi', link: '/teknisi/dashboard' },
    { title: 'Helpdesk Layanan', link: '/teknisi/ai-chat' }
  ],
  '/pimpinan/dashboard': [{ title: 'Pimpinan', link: '/pimpinan/dashboard' }],
  '/pimpinan/laporan': [
    { title: 'Pimpinan', link: '/pimpinan/dashboard' },
    { title: 'Laporan Fasilitas', link: '/pimpinan/laporan' }
  ],
  '/pimpinan/laporan-fasilitas': [
    { title: 'Pimpinan', link: '/pimpinan/dashboard' },
    { title: 'Laporan Fasilitas', link: '/pimpinan/laporan' }
  ],
  '/pimpinan/kepuasan': [
    { title: 'Pimpinan', link: '/pimpinan/dashboard' },
    { title: 'Kepuasan Pelanggan', link: '/pimpinan/kepuasan' }
  ],
  '/pimpinan/profil': [
    { title: 'Pimpinan', link: '/pimpinan/dashboard' },
    { title: 'Profil', link: '/pimpinan/profil' }
  ],
  '/pimpinan/notifikasi': [
    { title: 'Pimpinan', link: '/pimpinan/dashboard' },
    { title: 'Notifikasi', link: '/pimpinan/notifikasi' }
  ],
  '/pimpinan/ai-chat': [
    { title: 'Pimpinan', link: '/pimpinan/dashboard' },
    { title: 'Helpdesk Layanan', link: '/pimpinan/ai-chat' }
  ]
  // Add more custom mappings as needed
};

export function useBreadcrumbs() {
  const pathname = usePathname();

  const breadcrumbs = useMemo(() => {
    // Check if we have a custom mapping for this exact path
    if (routeMapping[pathname]) {
      return routeMapping[pathname];
    }

    // If no exact match, fall back to generating breadcrumbs from the path
    const segments = pathname.split('/').filter(Boolean);
    return segments.map((segment, index) => {
      const path = `/${segments.slice(0, index + 1).join('/')}`;
      return {
        title: segment.charAt(0).toUpperCase() + segment.slice(1),
        link: path
      };
    });
  }, [pathname]);

  return breadcrumbs;
}
