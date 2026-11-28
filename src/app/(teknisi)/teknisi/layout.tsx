import { cookies } from 'next/headers';
import RoleKBar from '@/components/kbar/role-kbar';
import RoleSidebar from '@/components/layout/role-sidebar';
import Header from '@/components/layout/header';
import { InfoSidebar } from '@/components/layout/info-sidebar';
import { InfobarProvider } from '@/components/ui/infobar';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { navTeknisi } from '@/config/nav-teknisi';
import { DATA_PROFIL } from '@/lib/mock/unj-fix';
import { getCurrentUser } from '@/lib/auth/server-session';
import { APP_NAME } from '@/lib/brand';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: `Portal Teknisi | ${APP_NAME}`,
  description:
    'Panel penugasan dan pelaporan pengerjaan teknisi sarana prasarana Fakultas Teknik Universitas Negeri Jakarta.',
  robots: {
    index: false,
    follow: false
  }
};

export default async function TeknisiLayout({ children }: { children: React.ReactNode }) {
  const currentUser = await getCurrentUser();
  if (!currentUser) {
    redirect('/login?redirect=/teknisi/dashboard');
  }

  // RBAC Guard: Hanya role teknisi yang berhak mengakses portal penugasan teknisi
  if (currentUser.role !== 'teknisi') {
    switch (currentUser.role) {
      case 'super_admin':
        redirect('/dashboard/overview');
      case 'pimpinan':
        redirect('/pimpinan/dashboard');
      case 'pelapor':
        redirect('/pelapor/dashboard');
      default:
        redirect('/login');
    }
  }

  const cookieStore = await cookies();
  const defaultOpen = cookieStore.get('sidebar_state')?.value === 'true';
  const roleUser = {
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
    unit: currentUser.nama_prodi || DATA_PROFIL.teknisi.unit
  };

  return (
    <RoleKBar navGroups={navTeknisi}>
      <SidebarProvider defaultOpen={defaultOpen}>
        <a
          href='#main-content'
          className='bg-background ring-ring sr-only rounded-md px-3 py-2 text-sm font-medium shadow focus:not-sr-only focus:absolute focus:top-2 focus:start-2 focus:z-50 focus:ring-2'
        >
          Skip to content
        </a>
        <RoleSidebar
          navGroups={navTeknisi}
          user={roleUser}
          dashboardUrl='/teknisi/dashboard'
          profileUrl='/teknisi/profil'
        />
        <SidebarInset id='main-content' tabIndex={-1} className='scroll-mt-16 min-w-0'>
          <Header />
          <InfobarProvider defaultOpen={false}>
            {children}
            <InfoSidebar side='right' />
          </InfobarProvider>
        </SidebarInset>
      </SidebarProvider>
    </RoleKBar>
  );
}
