import { NavGroup } from '@/types';

export const navPimpinan: NavGroup[] = [
  {
    label: 'Utama',
    items: [
      {
        title: 'Dashboard',
        url: '/pimpinan/dashboard',
        icon: 'dashboard',
        isActive: false,
        shortcut: ['d', 'p'],
        items: []
      },
      {
        title: 'Laporan Fasilitas',
        url: '/pimpinan/laporan',
        icon: 'product',
        shortcut: ['p', 'p'],
        isActive: false,
        items: []
      },
      {
        title: 'Sivitas & Teknisi',
        url: '/pimpinan/users',
        icon: 'teams',
        shortcut: ['u', 'u'],
        isActive: false,
        items: []
      },
      {
        title: 'Helpdesk Layanan',
        url: '/pimpinan/ai-chat',
        icon: 'help',
        shortcut: ['h', 'l'],
        isActive: false,
        items: []
      }
    ]
  },
  {
    label: 'Akun & Notifikasi',
    items: [
      {
        title: 'Profil Pimpinan',
        url: '/pimpinan/profil',
        icon: 'user',
        isActive: false,
        shortcut: ['p', 'r'],
        items: []
      },
      {
        title: 'Notifikasi',
        url: '/pimpinan/notifikasi',
        icon: 'notification',
        shortcut: ['n', 'n'],
        items: []
      }
    ]
  }
];
