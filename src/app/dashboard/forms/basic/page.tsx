import PageContainer from '@/components/layout/page-container';
import DemoForm from '@/components/forms/demo-form';

export const metadata = {
  title: 'Dashboard: Basic Form'
};

export default async function Page() {
  return (
    <PageContainer
      pageTitle='Formulir Pelaporan Kerusakan Fasilitas'
      pageDescription='Isi rincian fasilitas kampus yang mengalami kendala/kerusakan beserta lokasi gedung dan ruangan.'
    >
      <DemoForm />
    </PageContainer>
  );
}
