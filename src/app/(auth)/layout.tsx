import type { Metadata } from 'next';
import { APP_NAME, APP_TAGLINE } from '@/lib/brand';

export const metadata: Metadata = {
  title: `Masuk | ${APP_NAME} - ${APP_TAGLINE}`,
  description: 'Masuk ke portal sistem pemeliharaan dan pelaporan sarana prasarana Fakultas Teknik Universitas Negeri Jakarta.'
};

export default function AuthLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <div className='min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/20'>
      {children}
    </div>
  );
}
