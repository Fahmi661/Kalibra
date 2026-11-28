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
        title: 'Kepuasan Pelanggan',
        url: '/pimpinan/kepuasan',
        icon: 'star',
        shortcut: ['k', 'p'],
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
    label: 'Profil',
    items: [
      {
        title: 'Profil',
        url: '/pimpinan/profil',
        icon: 'user',
        isActive: false,
        shortcut: ['p', 'r'],
        items: []
      }
    ]
  },
  {
    label: 'Notifikasi',
    items: [
      {
        title: 'Notifikasi',
        url: '/pimpinan/notifikasi',
        icon: 'notification',
        isActive: false,
        shortcut: ['n', 'n'],
        items: []
      }
    ]
  }
];
