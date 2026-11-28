import KanbanViewPage from '@/features/kanban/components/kanban-view-page';
import type { Metadata } from 'next';
import { APP_NAME } from '@/lib/brand';

export const metadata: Metadata = {
  title: `Papan Progres Fasilitas | Teknisi ${APP_NAME}`,
  description: 'Alur penanganan teknis dan progres perbaikan fisik fasilitas sarpras FT UNJ.'
};

export default function TeknisiKanbanPage() {
  return <KanbanViewPage />;
}
