import PageContainer from '@/components/layout/page-container';
import UserListingPage from '@/features/users/components/user-listing';
import { searchParamsCache } from '@/lib/searchparams';
import type { SearchParams } from 'nuqs/server';
import { usersInfoContent } from '@/features/users/info-content';
import { UserFormSheetTrigger } from '@/features/users/components/user-form-sheet';
import type { Metadata } from 'next';
import { APP_NAME } from '@/lib/brand';

export const metadata: Metadata = {
  title: `Sivitas & Teknisi | Pimpinan ${APP_NAME}`,
  description: 'Daftar sivitas pelapor dan personel teknisi pemeliharaan fasilitas FT UNJ.'
};

type PageProps = {
  searchParams: Promise<SearchParams>;
};

export default async function PimpinanUsersPage(props: PageProps) {
  const searchParams = await props.searchParams;
  searchParamsCache.parse(searchParams);

  return (
    <PageContainer
      pageTitle='Sivitas & Tim Teknisi'
      pageDescription='Pemantauan data sivitas pelapor kampus dan personel teknisi penanggung jawab fasilitas UNJ.'
      infoContent={usersInfoContent}
      pageHeaderAction={<UserFormSheetTrigger />}
    >
      <UserListingPage />
    </PageContainer>
  );
}
