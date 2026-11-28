'use client';

import { Icons } from '@/components/icons';
import PageContainer from '@/components/layout/page-container';
import { Button } from '@/components/ui/button';
import { NotificationCard } from '@/components/ui/notification-card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useRouter, usePathname } from 'next/navigation';
import { useRoleNotification, type NotificationRole } from '../utils/store';
import { APP_NAME } from '@/lib/brand';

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

interface NotificationsPageProps {
  userRole?: NotificationRole;
  role?: NotificationRole;
}

export default function NotificationsPage({
  userRole,
  role: explicitRole
}: NotificationsPageProps = {}) {
  const activeRole = userRole || explicitRole;
  const {
    role,
    roleLabel,
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead
  } = useRoleNotification(activeRole);

  const router = useRouter();
  const pathname = usePathname();
  const count = unreadCount;

  const unreadNotifications = notifications.filter((n) => n.status === 'unread');
  const readNotifications = notifications.filter((n) => n.status === 'read');

  const renderList = (items: typeof notifications) => {
    if (items.length === 0) {
      return (
        <div className='flex flex-col items-center justify-center py-16'>
          <Icons.notification className='text-muted-foreground/40 mb-3 h-10 w-10' />
          <p className='text-muted-foreground text-sm font-medium'>Belum ada notifikasi</p>
          <p className='text-muted-foreground/70 text-xs mt-1'>
            Pemberitahuan terkait penanganan sarana prasarana akan muncul di sini.
          </p>
        </div>
      );
    }

    return (
      <div className='flex flex-col gap-2'>
        {items.map((notification) => (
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
    );
  };

  return (
    <PageContainer
      pageTitle={`Notifikasi`}
      pageDescription={`Pusat pemberitahuan dan pembaruan sistem ${APP_NAME} untuk ${roleLabel}.`}
      pageHeaderAction={
        count > 0 ? (
          <Button variant='outline' size='sm' onClick={markAllAsRead} className='gap-1.5'>
            <Icons.check className='h-4 w-4' />
            <span>Tandai semua dibaca</span>
          </Button>
        ) : undefined
      }
    >
      <Tabs defaultValue='all'>
        <TabsList>
          <TabsTrigger value='all'>Semua ({notifications.length})</TabsTrigger>
          <TabsTrigger value='unread'>
            Belum Dibaca ({unreadNotifications.length})
          </TabsTrigger>
          <TabsTrigger value='read'>Sudah Dibaca ({readNotifications.length})</TabsTrigger>
        </TabsList>
        <TabsContent value='all' className='mt-4'>
          {renderList(notifications)}
        </TabsContent>
        <TabsContent value='unread' className='mt-4'>
          {renderList(unreadNotifications)}
        </TabsContent>
        <TabsContent value='read' className='mt-4'>
          {renderList(readNotifications)}
        </TabsContent>
      </Tabs>
    </PageContainer>
  );
}
