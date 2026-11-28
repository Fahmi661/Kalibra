import KanbanViewPage from '@/features/kanban/components/kanban-view-page';
import { APP_NAME } from '@/lib/brand';

export const metadata = {
  title: `${APP_NAME}: Papan Progres`
};

export default async function page() {
  return <KanbanViewPage />;
}
