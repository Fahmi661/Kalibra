'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail
} from '@/components/ui/sidebar';
import { useFilteredNavGroups } from '@/hooks/use-nav';
import { Icons } from '@/components/icons';
import { NavGroup } from '@/types';
import { clearClientSession } from '@/lib/auth/session';
import { APP_NAME, APP_TAGLINE } from '@/lib/brand';

export interface RoleUserAccount {
  nama: string;
  email: string;
  role: string;
  initials: string;
  name?: string;
}

interface RoleSidebarProps {
  navGroups: NavGroup[];
  user: RoleUserAccount;
  dashboardUrl: string;
  profileUrl: string;
}

export default function RoleSidebar({
  navGroups,
  user,
  dashboardUrl,
  profileUrl
}: RoleSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const filteredGroups = useFilteredNavGroups(navGroups);
  const displayName = user.nama || user.name || 'Pengguna UNJ';
  const displayInitials =
    displayName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
      .toUpperCase() ||
    user.initials ||
    'UN';
  const rolePrefix = dashboardUrl.startsWith('/pelapor')
    ? '/pelapor'
    : dashboardUrl.startsWith('/teknisi')
      ? '/teknisi'
      : dashboardUrl.startsWith('/pimpinan')
        ? '/pimpinan'
        : '/dashboard';

  const notifikasiUrl =
    rolePrefix === '/pelapor'
      ? '/pelapor/notifikasi'
      : rolePrefix === '/teknisi'
        ? '/teknisi/notifikasi'
        : rolePrefix === '/pimpinan'
          ? '/pimpinan/notifikasi'
          : '/dashboard/notifications';

  // Strict RBAC client-side guard: pastikan setiap tautan menu tetap terkunci di portal role aktif
  const safeGroups = React.useMemo(
    () =>
      filteredGroups
        .map((group) => ({
          ...group,
          items: group.items
            .filter((item) => item.url === '#' || item.url.startsWith(rolePrefix))
            .map((item) => ({
              ...item,
              items: item.items?.filter((sub) => sub.url.startsWith(rolePrefix)) ?? []
            }))
        }))
        .filter((group) => group.items.length > 0),
    [filteredGroups, rolePrefix]
  );

  return (
    <Sidebar collapsible='icon'>
      <SidebarHeader>
        <div className='flex items-center gap-2 px-2 py-1.5 group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:justify-center'>
          <Icons.logo className='size-7 shrink-0 transition-transform duration-200 group-hover:scale-105' />
          <div className='flex flex-col flex-1 text-left leading-tight group-data-[collapsible=icon]:hidden'>
            <span className='truncate font-bold tracking-tight text-sm'>{APP_NAME}</span>
            <span className='text-muted-foreground truncate text-xs'>{APP_TAGLINE}</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className='overflow-x-hidden'>
        {safeGroups.map((group) => (
          <SidebarGroup key={group.label || 'ungrouped'} className='py-0'>
            {group.label && <SidebarGroupLabel>{group.label}</SidebarGroupLabel>}
            <SidebarMenu>
              {group.items.map((item) => {
                const Icon = item.icon ? Icons[item.icon] : Icons.logo;
                return item?.items && item?.items?.length > 0 ? (
                  <Collapsible
                    key={item.title}
                    defaultOpen={item.isActive}
                    render={<SidebarMenuItem />}
                  >
                    <CollapsibleTrigger
                      render={
                        <SidebarMenuButton
                          tooltip={item.title}
                          isActive={pathname === item.url}
                          className='group/collapsible'
                        />
                      }
                    >
                      {item.icon && <Icon />}
                      <span>{item.title}</span>
                      <Icons.chevronRight className='ml-auto transition-transform duration-200 group-data-panel-open/collapsible:rotate-90' />
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <SidebarMenuSub>
                        {item.items?.map((subItem) => (
                          <SidebarMenuSubItem key={subItem.title}>
                            <SidebarMenuSubButton
                              render={
                                <Link
                                  href={subItem.url}
                                  prefetch={false}
                                  aria-label={subItem.title}
                                />
                              }
                              isActive={pathname === subItem.url}
                            >
                              <span>{subItem.title}</span>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </Collapsible>
                ) : (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      render={<Link href={item.url} prefetch={false} aria-label={item.title} />}
                      tooltip={item.title}
                      isActive={pathname === item.url}
                    >
                      <Icon />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <SidebarMenuButton
                    size='lg'
                    tooltip={`${displayName} (${user.email})`}
                    title={`${displayName} — ${user.email}`}
                    className='h-auto min-h-12 py-2 data-popup-open:bg-sidebar-accent data-popup-open:text-sidebar-accent-foreground'
                  />
                }
              >
                <div className='bg-primary/10 text-primary flex aspect-square size-8 shrink-0 items-center justify-center rounded-lg font-bold text-xs'>
                  {displayInitials}
                </div>
                <div className='grid flex-1 min-w-0 text-left leading-tight group-data-[collapsible=icon]:hidden'>
                  <span
                    className='line-clamp-2 break-words text-xs font-semibold leading-snug text-foreground'
                    title={displayName}
                  >
                    {displayName}
                  </span>
                  <span
                    className='text-muted-foreground truncate text-[11px] mt-0.5'
                    title={user.email}
                  >
                    {user.email}
                  </span>
                </div>
                <Icons.chevronsDown className='ml-auto size-4 shrink-0' />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className='w-(--anchor-width) min-w-60 rounded-lg'
                side='bottom'
                align='end'
                sideOffset={4}
              >
                <DropdownMenuGroup>
                  <DropdownMenuLabel className='p-0 font-normal'>
                    <div className='flex items-start gap-2.5 px-2.5 py-2 text-left text-sm'>
                      <div className='bg-primary/10 text-primary flex aspect-square size-8 shrink-0 items-center justify-center rounded-lg font-bold text-xs mt-0.5'>
                        {displayInitials}
                      </div>
                      <div className='grid flex-1 min-w-0 leading-tight'>
                        <span className='whitespace-normal break-words text-xs font-semibold text-foreground leading-snug'>
                          {displayName}
                        </span>
                        <span className='text-muted-foreground break-all text-[11px] mt-0.5'>
                          {user.email}
                        </span>
                      </div>
                    </div>
                  </DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem onClick={() => router.push(dashboardUrl)}>
                    <Icons.dashboard className='mr-2 h-4 w-4' />
                    Dashboard
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push(profileUrl)}>
                    <Icons.user className='mr-2 h-4 w-4' />
                    Profil
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push(notifikasiUrl)}>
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
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
