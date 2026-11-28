'use client';

import { Icons } from '@/components/icons';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { NotificationCard } from '@/components/ui/notification-card';
import { useRoleNotification } from '../utils/store';
import { useRouter, usePathname } from 'next/navigation';

const MAX_VISIBLE = 5;

function resolveSafeRoute(href: string | undefined, actionId: string, pathname: string): string {
  const isPimpinan = pathname.startsWith('/pimpinan');
  const isTeknisi = pathname.startsWith('/teknisi');
  const isPelapor = pathname.startsWith('/pelapor');

  if (href) {
    if (isTeknisi && !href.startsWith('/teknisi')) return '/teknisi/dashboard';
    if (isPimpinan && !href.startsWith('/pimpinan')) return '/pimpinan/dashboard';
    if (isPelapor && !href.startsWith('/pelapor')) return '/pelapor/dashboard';
    if (!isTeknisi && !isPimpinan && !isPelapor && !href.startsWith('/dashboard')) return '/dashboard/overview';
    return href;
  }

  if (actionId === 'view-product' || actionId === 'view-laporan') {
    if (isPimpinan) return '/pimpinan/laporan';
    if (isPelapor) return '/pelapor/riwayat';
    if (isTeknisi) return '/teknisi/tugas';
    return '/dashboard/product';
  }
  if (actionId === 'open' || actionId === 'view-kanban') {
    if (isTeknisi) return '/teknisi/kanban';
    if (isPimpinan) return '/pimpinan/laporan';
    return '/dashboard/kanban';
  }
  if (actionId === 'open-faq' || actionId === 'open-ai') {
    if (isTeknisi) return '/teknisi/ai-chat';
    if (isPimpinan) return '/pimpinan/ai-chat';
    if (isPelapor) return '/pelapor/ai-chat';
    return '/dashboard/ai-chat';
  }

  if (isTeknisi) return '/teknisi/dashboard';
  if (isPimpinan) return '/pimpinan/dashboard';
  if (isPelapor) return '/pelapor/dashboard';
  return '/dashboard/overview';
}

export function NotificationCenter() {
  const {
    role,
    roleLabel,
    notificationsPageUrl,
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead
  } = useRoleNotification();

  const router = useRouter();
  const pathname = usePathname();
  const count = unreadCount;
  const visibleNotifications = notifications.slice(0, MAX_VISIBLE);

  return (
    <Popover>
      <PopoverTrigger render={<Button variant='ghost' size='icon' className='relative h-8 w-8' />}>
        <Icons.notification className='h-4 w-4' />
        {count > 0 && (
          <span className='bg-destructive text-destructive-foreground absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-medium'>
            {count > 9 ? '9+' : count}
          </span>
        )}
        <span className='sr-only'>Notifikasi</span>
      </PopoverTrigger>
      <PopoverContent align='end' className='w-[calc(100vw-2rem)] p-0 sm:w-[380px] flex flex-col overflow-hidden' sideOffset={8}>
        <div className='flex items-center justify-between px-4 pt-3 pb-2 shrink-0'>
          <div className='flex flex-col gap-0.5'>
            <Link href={notificationsPageUrl} className='group flex items-center gap-1.5'>
              <h4 className='text-sm font-semibold group-hover:underline'>Notifikasi</h4>
              <Icons.chevronRight className='text-muted-foreground h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5' />
            </Link>
            <span className='text-muted-foreground text-[11px] font-normal'>
              {roleLabel}
            </span>
          </div>
          <div className='flex items-center gap-1.5'>
            {count > 0 && (
              <span className='bg-primary/10 text-primary rounded-full px-2 py-0.5 text-xs font-medium'>
                {count} baru
              </span>
            )}
            {count > 0 && (
              <Button
                variant='ghost'
                size='sm'
                className='text-muted-foreground hover:text-foreground h-auto px-2 py-1 text-xs'
                onClick={markAllAsRead}
              >
                Tandai dibaca
              </Button>
            )}
          </div>
        </div>
        <Separator className='shrink-0' />
        <ScrollArea className='h-[360px] w-full'>
          {notifications.length === 0 ? (
            <div className='flex flex-col items-center justify-center py-12'>
              <Icons.notification className='text-muted-foreground/40 mb-2 h-8 w-8' />
              <p className='text-muted-foreground text-sm'>Belum ada notifikasi</p>
            </div>
          ) : (
            <div className='flex flex-col gap-1.5 p-2'>
              {visibleNotifications.map((notification) => (
                <NotificationCard
                  key={notification.id}
                  id={notification.id}
                  title={notification.title}
                  body={notification.body}
                  status={notification.status}
                  createdAt={notification.createdAt}
                  actions={notification.actions}
                  onMarkAsRead={markAsRead}
                  onAction={(notifId, actionId, actionType, href) => {
                    const route = resolveSafeRoute(href, actionId, pathname);
                    if (route) {
                      markAsRead(notifId);
                      router.push(route);
                    }
                  }}
                />
              ))}
            </div>
          )}
        </ScrollArea>
        {notifications.length > 0 && (
          <div className='p-2 text-center border-t bg-muted/20 shrink-0'>
            <Link
              href={notificationsPageUrl}
              className='text-primary text-xs font-medium hover:underline inline-flex items-center gap-1'
            >
              <span>Lihat semua notifikasi</span>
              <Icons.arrowRight className='h-3 w-3' />
            </Link>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
