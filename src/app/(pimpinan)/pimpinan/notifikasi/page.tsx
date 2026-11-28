import NotificationsPage from '@/features/notifications/components/notifications-page';
import type { Metadata } from 'next';
import { APP_NAME } from '@/lib/brand';

export const metadata: Metadata = {
  title: `Notifikasi Pimpinan | ${APP_NAME}`,
  description: 'Pusat ringkasan dan eskalasi fasilitas kampus pimpinan FT UNJ.'
};

export default function PimpinanNotifikasiPage() {
  return <NotificationsPage userRole='pimpinan' />;
}
