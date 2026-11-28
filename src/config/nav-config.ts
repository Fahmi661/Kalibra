import { NavGroup } from '@/types';

/**
 * Navigation configuration for KALIBRA (SuperAdmin)
 */
export const navGroups: NavGroup[] = [
  {
    label: 'Utama',
    items: [
      {
        title: 'Dashboard',
        url: '/dashboard/overview',
        icon: 'dashboard',
        isActive: false,
        shortcut: ['d', 'd'],
        items: []
      },
      {
        title: 'Laporan Fasilitas',
        url: '/dashboard/product',
        icon: 'product',
        shortcut: ['p', 'p'],
        isActive: false,
        items: []
      },
      {
        title: 'Papan Progres',
        url: '/dashboard/kanban',
        icon: 'kanban',
        shortcut: ['k', 'k'],
        isActive: false,
        items: []
      },
      {
        title: 'Sivitas & Teknisi',
        url: '/dashboard/users',
        icon: 'teams',
        shortcut: ['u', 'u'],
        isActive: false,
        items: []
      },
      {
        title: 'Kepuasan Pelanggan',
        url: '/dashboard/kepuasan',
        icon: 'star',
        shortcut: ['r', 'a'],
        isActive: false,
        items: []
      },
      {
        title: 'Helpdesk Layanan',
        url: '/dashboard/ai-chat',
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
        url: '/dashboard/profil',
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
        url: '/dashboard/notifications',
        icon: 'notification',
        shortcut: ['n', 'n'],
        items: []
      }
    ]
  }
];
