import ChatViewPage from '@/features/chat/components/chat-view-page';

export const metadata = {
  title: 'Dashboard: Pusat Koordinasi'
};

export default async function Page() {
  return <ChatViewPage userRole='admin' />;
}
