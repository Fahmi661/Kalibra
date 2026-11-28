import { DATA_PROFIL } from '@/lib/mock/unj-fix';
import ProfilePageContent from '@/features/role-common/components/profile-page-content';
import { getCurrentUser } from '@/lib/auth/server-session';
import type { Metadata } from 'next';
import { APP_NAME } from '@/lib/brand';

export const metadata: Metadata = {
  title: `Profil Saya | Pelapor ${APP_NAME}`,
  description: 'Kelola data pribadi dan akun pelapor civitas Fakultas Teknik Universitas Negeri Jakarta.'
};

export default async function PelaporProfilePage() {
  const currentUser = await getCurrentUser();
  const profileData = currentUser
    ? {
        ...DATA_PROFIL.pelapor,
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
            .toUpperCase() || 'AF',
        prodi: currentUser.nama_prodi || DATA_PROFIL.pelapor.prodi,
        unit: currentUser.nama_prodi || DATA_PROFIL.pelapor.unit,
        telepon: currentUser.nomor_hp || DATA_PROFIL.pelapor.telepon
      }
    : DATA_PROFIL.pelapor;

  return <ProfilePageContent initialData={profileData} />;
}
