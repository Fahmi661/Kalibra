import PageContainer from '@/components/layout/page-container';
import { TeknisiAiChat } from '@/features/ai-chat/components/role-ai-chat';
import type { Metadata } from 'next';
import { APP_NAME } from '@/lib/brand';

export const metadata: Metadata = {
  title: `Helpdesk Layanan | Portal Teknisi ${APP_NAME}`,
  description: 'Pusat bantuan teknis perbaikan fasilitas, standar K3, dan logistik suku cadang FT UNJ.'
};

export default function TeknisiAiChatPage() {
  return (
    <PageContainer>
      <div className='flex flex-1 flex-col space-y-4'>
        <TeknisiAiChat />
      </div>
    </PageContainer>
  );
}
