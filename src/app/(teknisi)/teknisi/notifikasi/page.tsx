import NotificationsPage from '@/features/notifications/components/notifications-page';
import type { Metadata } from 'next';
import { APP_NAME } from '@/lib/brand';

export const metadata: Metadata = {
  title: `Notifikasi Teknisi | ${APP_NAME}`,
  description: `Daftar penugasan perbaikan dan pemberitahuan sarana prasarana teknisi ${APP_NAME}.`
};

export default function TeknisiNotifikasiPage() {
  return <NotificationsPage userRole='teknisi' />;
}
