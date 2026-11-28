import NotificationsPage from '@/features/notifications/components/notifications-page';
import type { Metadata } from 'next';
import { APP_NAME } from '@/lib/brand';

export const metadata: Metadata = {
  title: `Notifikasi Pelapor | ${APP_NAME}`,
  description: 'Pusat notifikasi dan status laporan fasilitas kampus sivitas UNJ.'
};

export default function PelaporNotifikasiPage() {
  return <NotificationsPage userRole='pelapor' />;
}
