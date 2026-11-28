import PageContainer from '@/components/layout/page-container';
import { PimpinanAiChat } from '@/features/ai-chat/components/role-ai-chat';
import type { Metadata } from 'next';
import { APP_NAME } from '@/lib/brand';

export const metadata: Metadata = {
  title: `Helpdesk Layanan | Portal Eksekutif ${APP_NAME}`,
  description: 'Pusat bantuan eksekutif, indikator kinerja fasilitas, efisiensi penanganan, dan kebijakan sarpras UNJ.'
};

export default function PimpinanAiChatPage() {
  return (
    <PageContainer>
      <div className='flex flex-1 flex-col space-y-4'>
        <PimpinanAiChat />
      </div>
    </PageContainer>
  );
}
