import * as React from 'react';
import type { Metadata } from 'next';
import RegisterView from '@/features/auth/components/register-view';
import { Icons } from '@/components/icons';
import { APP_NAME, APP_TAGLINE } from '@/lib/brand';

export const metadata: Metadata = {
  title: `Registrasi Kata Sandi | ${APP_NAME} - ${APP_TAGLINE}`,
  description: `Aktivasi akun pelapor dan pembuatan kata sandi ${APP_NAME} Fakultas Teknik Universitas Negeri Jakarta.`
};

export default function RegisterPage() {
  return (
    <React.Suspense
      fallback={
        <div className='flex min-h-screen items-center justify-center'>
          <Icons.spinner className='size-8 animate-spin text-muted-foreground' />
        </div>
      }
    >
      <RegisterView />
    </React.Suspense>
  );
}
