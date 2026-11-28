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
        isActive: false,
        shortcut: ['k', 't'],
        items: []
      },
      {
        title: 'Kepuasan Pelanggan',
        url: '/teknisi/kepuasan',
        icon: 'star',
        isActive: false,
        shortcut: ['r', 't'],
        items: []
      },
      {
        title: 'Helpdesk Layanan',
        url: '/teknisi/ai-chat',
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
        url: '/teknisi/profil',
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
        url: '/teknisi/notifikasi',
        icon: 'notification',
        isActive: false,
        shortcut: ['n', 't'],
        items: []
      }
    ]
  }
];
