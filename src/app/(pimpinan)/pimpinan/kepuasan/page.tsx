import PlaystoreSatisfactionView from '@/features/role-common/components/playstore-satisfaction-view';
import { APP_NAME } from '@/lib/brand';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: `Kepuasan Pelanggan | Pimpinan ${APP_NAME}`,
  description:
    'Ringkasan indeks kepuasan sivitas, distribusi rating bintang, dan ulasan layanan KALIBRA FT UNJ.'
};

export default function PimpinanKepuasanPage() {
  return <PlaystoreSatisfactionView portalLabel='Portal Pimpinan' />;
}
