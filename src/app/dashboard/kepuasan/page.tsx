import PlaystoreSatisfactionView from '@/features/role-common/components/playstore-satisfaction-view';
import { APP_NAME } from '@/lib/brand';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: `Kepuasan Pelanggan | SuperAdmin ${APP_NAME}`,
  description:
    'Evaluasi rating bintang dan ulasan kepuasan layanan KALIBRA FT UNJ secara menyeluruh.'
};

export default function AdminKepuasanPage() {
  return <PlaystoreSatisfactionView portalLabel='Portal SuperAdmin' />;
}
