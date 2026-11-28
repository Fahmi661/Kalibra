'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useRouter } from 'next/navigation';
import { Icons } from '@/components/icons';
import { clearClientSession } from '@/lib/auth/session';
import { APP_NAME } from '@/lib/brand';

export function UserNav() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = React.useState<{
    nama: string;
    email: string;
    initials: string;
  }>({
    nama: `Admin ${APP_NAME}`,
    email: 'admin.sarpras@unj.ac.id',
    initials: 'AD'
  });

  React.useEffect(() => {
    fetch('/api/me')
      .then((res) => (res.ok ? res.json() : null))
      .then((res) => {
        if (res && res.status === 'success' && res.data) {
          const nama = res.data.nama;
          const email = res.data.email;
          const initials =
            nama
              .split(' ')
              .filter(Boolean)
              .slice(0, 2)
              .map((w: string) => w[0])
              .join('')
              .toUpperCase() || 'AD';
          setCurrentUser({ nama, email, initials });
        }
      })
      .catch(() => {});
  }, []);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant='ghost' className='relative h-8 w-8 rounded-full' />}
      >
        <Avatar className='h-8 w-8'>
          <AvatarFallback className='bg-primary/10 text-primary flex items-center justify-center p-1 text-xs font-bold'>
            {currentUser.initials}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent className='w-56' align='end' sideOffset={10}>
        <DropdownMenuGroup>
          <DropdownMenuLabel className='font-normal'>
            <div className='flex flex-col space-y-1'>
              <p className='text-sm leading-none font-medium'>{currentUser.nama}</p>
              <p className='text-muted-foreground text-xs leading-none'>{currentUser.email}</p>
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={() => router.push('/dashboard/overview')}>
            <Icons.dashboard className='mr-2 h-4 w-4' />
            Dashboard
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => router.push('/dashboard/product')}>
            <Icons.product className='mr-2 h-4 w-4' />
            Laporan Fasilitas
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => router.push('/dashboard/profil')}>
            <Icons.user className='mr-2 h-4 w-4' />
            Profil
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => router.push('/dashboard/notifications')}>
            <Icons.notification className='mr-2 h-4 w-4' />
            Notifikasi
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={async () => {
            await fetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
            clearClientSession();
            if (typeof window !== 'undefined') {
              window.location.assign('/login');
            } else {
              router.push('/login');
              router.refresh();
            }
          }}
          className='text-destructive focus:text-destructive'
        >
          <Icons.logout className='mr-2 h-4 w-4' />
          Keluar (Logout)
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
