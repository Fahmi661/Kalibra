import ChatViewPage from '@/features/chat/components/chat-view-page';
import { APP_NAME } from '@/lib/brand';

export const metadata = {
  title: `Pusat Koordinasi Pimpinan | ${APP_NAME}`
};

export default function PimpinanChatPage() {
  return <ChatViewPage userRole='pimpinan' />;
}
