import { DATA_PROFIL } from '@/lib/mock/unj-fix';
import ProfilePageContent from '@/features/role-common/components/profile-page-content';
import { getCurrentUser } from '@/lib/auth/server-session';
import { APP_NAME } from '@/lib/brand';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: `Profil Teknisi | ${APP_NAME}`,
  description: 'Kelola data identitas penugasan teknisi pemeliharaan fasilitas Universitas Negeri Jakarta.'
};

export default async function TeknisiProfilePage() {
  const currentUser = await getCurrentUser();
  const profileData = currentUser
    ? {
        ...DATA_PROFIL.teknisi,
        nama: currentUser.nama,
        email: currentUser.email,
        nip: currentUser.nomor_identitas || currentUser.id,
        initials:
          currentUser.nama
            .split(' ')
            .filter(Boolean)
            .slice(0, 2)
            .map((w) => w[0])
            .join('')
            .toUpperCase() || 'BT',
        prodi: currentUser.nama_prodi || DATA_PROFIL.teknisi.prodi,
        unit: currentUser.nama_prodi || DATA_PROFIL.teknisi.unit,
        telepon: currentUser.nomor_hp || DATA_PROFIL.teknisi.telepon
      }
    : DATA_PROFIL.teknisi;

  return <ProfilePageContent initialData={profileData} />;
}
