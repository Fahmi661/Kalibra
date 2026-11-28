import { NavGroup } from '@/types';

export const navPelapor: NavGroup[] = [
  {
    label: 'Menu Pelapor',
    items: [
      {
        title: 'Dashboard',
        url: '/pelapor/dashboard',
        icon: 'dashboard',
        isActive: false,
        shortcut: ['d', 'l'],
        items: []
      },
      {
        title: 'Buat Laporan',
        url: '/pelapor/buat-laporan',
        icon: 'add',
        isActive: false,
        shortcut: ['b', 'l'],
        items: []
      },
      {
        title: 'Riwayat Laporan',
        url: '/pelapor/riwayat',
        icon: 'page',
        isActive: false,
        shortcut: ['r', 'l'],
        items: []
      },
      {
        title: 'Feedback Layanan',
        url: '/pelapor/feedback',
        icon: 'star',
        isActive: false,
        shortcut: ['f', 'b'],
        items: []
      },
      {
        title: 'Helpdesk Layanan',
        url: '/pelapor/ai-chat',
        icon: 'help',
        isActive: false,
        shortcut: ['h', 'l'],
        items: []
      }
    ]
  },
  {
    label: 'Profil',
    items: [
      {
        title: 'Profil',
        url: '/pelapor/profil',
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
        url: '/pelapor/notifikasi',
        icon: 'notification',
        isActive: false,
        shortcut: ['n', 'p'],
        items: []
      }
    ]
  }
];
