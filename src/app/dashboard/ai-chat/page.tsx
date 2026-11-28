import PageContainer from '@/components/layout/page-container';
import { AdminAiChat } from '@/features/ai-chat/components/role-ai-chat';
import { APP_NAME } from '@/lib/brand';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: `Helpdesk Layanan | Admin ${APP_NAME}`,
  description: 'Pusat bantuan operasional, tata kelola disposisi laporan, eskalasi darurat, dan SOP sarpras UNJ.'
};

export default function Page() {
  return (
    <PageContainer>
      <div className='flex flex-1 flex-col space-y-4'>
        <AdminAiChat />
      </div>
    </PageContainer>
  );
}
