'use client';
import React, { Suspense } from 'react';
import { ActiveThemeProvider } from '@/components/themes/active-theme';
import QueryProvider from '@/components/layout/query-provider';
import { SecurityToastListener } from '@/components/layout/security-toast-listener';

export default function Providers({
  activeThemeValue,
  children
}: {
  activeThemeValue: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <ActiveThemeProvider initialTheme={activeThemeValue}>
        <QueryProvider>
          <Suspense fallback={null}>
            <SecurityToastListener />
          </Suspense>
          {children}
        </QueryProvider>
      </ActiveThemeProvider>
    </>
  );
}
