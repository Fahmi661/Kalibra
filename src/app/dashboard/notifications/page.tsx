import NotificationsPage from '@/features/notifications/components/notifications-page';
import { APP_NAME } from '@/lib/brand';

export const metadata = {
  title: `Notifikasi Administrator | ${APP_NAME}`,
  description: `Daftar notifikasi dan pemberitahuan sistem sarana prasarana ${APP_NAME}.`
};

export default async function Page() {
  return <NotificationsPage />;
}
