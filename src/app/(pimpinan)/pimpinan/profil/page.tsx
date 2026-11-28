import { DATA_PROFIL } from '@/lib/mock/unj-fix';
import ProfilePageContent from '@/features/role-common/components/profile-page-content';
import { getCurrentUser } from '@/lib/auth/server-session';
import type { Metadata } from 'next';
import { APP_NAME } from '@/lib/brand';

export const metadata: Metadata = {
  title: `Profil Eksekutif | Pimpinan ${APP_NAME}`,
  description: 'Kelola data identitas dan pengaturan akun pimpinan Fakultas Teknik Universitas Negeri Jakarta.'
};

export default async function PimpinanProfilePage() {
  const currentUser = await getCurrentUser();
  const profileData = currentUser
    ? {
        ...DATA_PROFIL.pimpinan,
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
            .toUpperCase() || 'PH',
        prodi: currentUser.nama_prodi || DATA_PROFIL.pimpinan.prodi,
        unit: currentUser.nama_prodi || DATA_PROFIL.pimpinan.unit,
        telepon: currentUser.nomor_hp || DATA_PROFIL.pimpinan.telepon
      }
    : DATA_PROFIL.pimpinan;

  return <ProfilePageContent initialData={profileData} />;
}
