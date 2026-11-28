import { DATA_PROFIL } from '@/lib/mock/unj-fix';
import ProfilePageContent from '@/features/role-common/components/profile-page-content';
import { getCurrentUser } from '@/lib/auth/server-session';
import type { Metadata } from 'next';
import { APP_NAME } from '@/lib/brand';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: `Profil Admin | ${APP_NAME}`,
  description:
    'Kelola data identitas dan pengaturan akun Super Administrator Fakultas Teknik Universitas Negeri Jakarta.'
};

export default async function AdminProfilePage() {
  const currentUser = await getCurrentUser();
  const profileData = currentUser
    ? {
        ...DATA_PROFIL.admin,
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
            .toUpperCase() || 'SA',
        prodi: currentUser.nama_prodi || DATA_PROFIL.admin.prodi,
        unit: currentUser.nama_prodi || DATA_PROFIL.admin.unit,
        telepon: currentUser.nomor_hp || DATA_PROFIL.admin.telepon
      }
    : DATA_PROFIL.admin;

  return <ProfilePageContent initialData={profileData} />;
}
