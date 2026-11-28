import { NavGroup } from '@/types';

export const navTeknisi: NavGroup[] = [
  {
    label: 'Menu Teknisi',
    items: [
      {
        title: 'Dashboard',
        url: '/teknisi/dashboard',
        icon: 'dashboard',
        isActive: false,
        shortcut: ['d', 't'],
        items: []
      },
      {
        title: 'Laporan Ditugaskan',
        url: '/teknisi/tugas',
        icon: 'clipboardCheck',
        isActive: false,
        shortcut: ['l', 't'],
        items: []
      },
      {
        title: 'Papan Progres',
        url: '/teknisi/kanban',
        icon: 'kanban',
        shortcut: ['k', 't'],
        isActive: false,
        items: []
      },
      {
        title: 'Helpdesk Layanan',
        url: '/teknisi/ai-chat',
        icon: 'help',
        shortcut: ['h', 'l'],
        isActive: false,
        items: []
      },
      {
        title: 'Notifikasi',
        url: '/teknisi/notifikasi',
        icon: 'notification',
        shortcut: ['n', 't'],
        isActive: false,
        items: []
      },
      {
        title: 'Profil Saya',
        url: '/teknisi/profil',
        icon: 'user',
        isActive: false,
        shortcut: ['p', 'r'],
        items: []
      }
    ]
  }
];
