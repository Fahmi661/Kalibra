'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button, buttonVariants } from '@/components/ui/button';
import { Icons } from '@/components/icons';
import { ThemeModeToggle } from '@/components/themes/theme-mode-toggle';
import { cn } from '@/lib/utils';
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription
} from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { APP_NAME, APP_TAGLINE } from '@/lib/brand';

const navLinks = [
  { href: '#lacak-tiket', label: 'Lacak Tiket' },
  { href: '#alur', label: 'Alur Penanganan' },
  { href: '#kampus', label: 'Wilayah Kampus' },
  { href: '#kontak', label: 'Pusat Bantuan' }
];

export function LandingNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className='bg-background/80 sticky top-0 z-50 w-full border-b backdrop-blur-md'
    >
      <div className='container mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between px-3 sm:px-6'>
        {/* Brand Identity KALIBRA Owl Logo */}
        <Link href='/' className='flex items-center gap-2 sm:gap-2.5 shrink-0 group'>
          <Icons.logo className='size-7 sm:size-8 shrink-0 transition-transform duration-200 group-hover:scale-105' />
          <div className='flex flex-col text-left leading-tight'>
            <span className='font-bold tracking-tight text-sm sm:text-base text-foreground'>
              {APP_NAME}
            </span>
            <span className='text-muted-foreground text-[10px] sm:text-xs font-normal'>
              {APP_TAGLINE}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className='hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground'>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className='hover:text-foreground transition-colors'
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className='hidden md:flex items-center gap-2 sm:gap-3'>
          <ThemeModeToggle />
          <Link
            href='/login'
            className={cn(
              buttonVariants({ variant: 'default', size: 'sm' }),
              'rounded-full font-semibold shadow-xs'
            )}
            aria-label='Masuk ke Akun'
          >
            <Icons.login className='mr-1.5 size-4' />
            <span>Masuk</span>
          </Link>
        </div>

        {/* Mobile Actions - Ringkas, Rapih, Tidak Numpuk */}
        <div className='flex md:hidden items-center gap-1.5 sm:gap-2'>
          <ThemeModeToggle />

          <Link
            href='/login'
            className={cn(
              buttonVariants({ variant: 'outline', size: 'sm' }),
              'hidden sm:inline-flex h-8 px-2.5 text-xs font-medium rounded-full'
            )}
            aria-label='Masuk ke Akun'
          >
            <Icons.login className='mr-1 size-3.5' />
            <span>Masuk</span>
          </Link>

          {/* Mobile Navigation Drawer */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger
              render={
                <Button
                  variant='ghost'
                  size='icon-sm'
                  aria-label='Buka Menu Navigasi'
                />
              }
            >
              <Icons.menu className='size-5' />
            </SheetTrigger>
            <SheetContent side='right' className='flex flex-col p-5 w-72 sm:w-80'>
              <SheetHeader className='p-0 pb-3 text-left'>
                <div className='flex items-center gap-2'>
                  <Icons.logo className='size-7 shrink-0' />
                  <div className='flex flex-col text-left leading-tight'>
                    <SheetTitle className='text-sm font-bold tracking-tight'>
                      {APP_NAME}
                    </SheetTitle>
                    <SheetDescription className='text-xs text-muted-foreground'>
                      {APP_TAGLINE}
                    </SheetDescription>
                  </div>
                </div>
              </SheetHeader>

              <Separator />

              {/* Navigation Anchors */}
              <div className='flex flex-col gap-1 py-2'>
                <span className='text-[11px] font-semibold uppercase tracking-wider text-muted-foreground px-2 pb-1'>
                  Navigasi Halaman
                </span>
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className='flex items-center justify-between rounded-md px-2.5 py-2 text-sm font-medium text-foreground/80 hover:bg-muted hover:text-foreground transition-colors'
                  >
                    <span>{link.label}</span>
                    <Icons.chevronRight className='size-4 text-muted-foreground' />
                  </a>
                ))}
              </div>

              <Separator />

              {/* Action Buttons */}
              <div className='flex flex-col gap-2 pt-2 mt-auto'>
                <Link
                  href='/login'
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    buttonVariants({ variant: 'default', size: 'sm' }),
                    'w-full justify-center rounded-lg font-medium'
                  )}
                  aria-label='Buat Laporan Kerusakan'
                >
                  <Icons.add className='mr-1.5 size-4' />
                  <span>Buat Laporan Kerusakan</span>
                </Link>
                <Link
                  href='/login'
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    buttonVariants({ variant: 'outline', size: 'sm' }),
                    'w-full justify-center rounded-lg font-medium'
                  )}
                  aria-label='Masuk ke Akun'
                >
                  <Icons.login className='mr-1.5 size-4' />
                  <span>Masuk ke Akun</span>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
