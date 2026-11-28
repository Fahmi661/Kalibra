import { redirect } from 'next/navigation';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function PelaporLaporanDetailRedirect({ params }: PageProps) {
  const { id } = await params;
  redirect(`/pelapor/riwayat/${encodeURIComponent(id)}`);
}

