import { cookies } from 'next/headers';
import RoleKBar from '@/components/kbar/role-kbar';
import RoleSidebar from '@/components/layout/role-sidebar';
import Header from '@/components/layout/header';
import { InfoSidebar } from '@/components/layout/info-sidebar';
import { InfobarProvider } from '@/components/ui/infobar';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { navPimpinan } from '@/config/nav-pimpinan';
import { DATA_PROFIL } from '@/lib/mock/unj-fix';
import { getCurrentUser } from '@/lib/auth/server-session';
import { APP_NAME } from '@/lib/brand';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: `Dashboard Pimpinan | ${APP_NAME}`,
  description:
    'Portal pemantauan eksekutif sarana prasarana Fakultas Teknik Universitas Negeri Jakarta.',
  robots: {
    index: false,
    follow: false
  }
};

export default async function PimpinanLayout({ children }: { children: React.ReactNode }) {
  const currentUser = await getCurrentUser();
  if (!currentUser) {
    redirect('/login?redirect=/pimpinan/dashboard');
  }

  // RBAC Guard: Hanya role pimpinan yang berhak mengakses portal eksekutif pimpinan
  if (currentUser.role !== 'pimpinan') {
    switch (currentUser.role) {
      case 'super_admin':
        redirect('/dashboard/overview');
      case 'teknisi':
        redirect('/teknisi/dashboard');
      case 'pelapor':
        redirect('/pelapor/dashboard');
      default:
        redirect('/login');
    }
  }

  const cookieStore = await cookies();
  const defaultOpen = cookieStore.get('sidebar_state')?.value === 'true';
  const roleUser = {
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
    unit: currentUser.nama_prodi || DATA_PROFIL.pimpinan.unit
  };

  return (
    <RoleKBar navGroups={navPimpinan}>
      <SidebarProvider defaultOpen={defaultOpen}>
        <a
          href='#main-content'
          className='bg-background ring-ring sr-only rounded-md px-3 py-2 text-sm font-medium shadow focus:not-sr-only focus:absolute focus:top-2 focus:start-2 focus:z-50 focus:ring-2'
        >
          Skip to content
        </a>
        <RoleSidebar
          navGroups={navPimpinan}
          user={roleUser}
          dashboardUrl='/pimpinan/dashboard'
          profileUrl='/pimpinan/profil'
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
