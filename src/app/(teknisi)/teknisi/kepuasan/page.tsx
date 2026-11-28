import TeknisiRatingView from '@/features/role-common/components/teknisi-rating-view';
import { getCurrentUser } from '@/lib/auth/server-session';
import { APP_NAME } from '@/lib/brand';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: `Kepuasan Pelanggan & Rating Kinerja | Teknisi ${APP_NAME}`,
  description: 'Ringkasan rating kinerja perbaikan dan ulasan pelapor untuk teknisi sarpras FT UNJ.'
};

export default async function TeknisiKepuasanPage() {
  const user = await getCurrentUser();
  return <TeknisiRatingView teknisiName={user?.nama || 'Budi Santoso'} />;
}
