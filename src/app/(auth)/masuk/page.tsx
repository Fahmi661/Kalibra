import SignInViewPage from '@/features/auth/components/sign-in-view';
import type { Metadata } from 'next';
import { APP_NAME, APP_TAGLINE } from '@/lib/brand';

export const metadata: Metadata = {
  title: `Masuk | ${APP_NAME} - ${APP_TAGLINE}`,
  description: 'Masuk ke portal sistem pemeliharaan dan pelaporan sarana prasarana Fakultas Teknik Universitas Negeri Jakarta.'
};

export default function MasukPage() {
  const isPreview =
    process.env.LOGIN_PREVIEW_ONLY === 'true' && process.env.NODE_ENV !== 'production';

  if (process.env.NODE_ENV === 'production' && process.env.LOGIN_PREVIEW_ONLY === 'true') {
    console.error('[SECURITY ERROR] LOGIN_PREVIEW_ONLY is refused in production environment.');
  }

  return <SignInViewPage previewMode={isPreview} />;
}
