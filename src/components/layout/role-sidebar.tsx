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
  const displayInitials = displayName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase() || user.initials || 'UN';
  const notifikasiUrl = dashboardUrl.startsWith('/pelapor')
    ? '/pelapor/notifikasi'
    : dashboardUrl.startsWith('/teknisi')
      ? '/teknisi/notifikasi'
      : dashboardUrl.startsWith('/pimpinan')
        ? '/pimpinan/notifikasi'
        : '/dashboard/notifications';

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
        {filteredGroups.map((group) => (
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
                              render={<Link href={subItem.url} aria-label={subItem.title} />}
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
                      render={<Link href={item.url} aria-label={item.title} />}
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
                    className='data-popup-open:bg-sidebar-accent data-popup-open:text-sidebar-accent-foreground'
                  />
                }
              >
                <div className='bg-primary/10 text-primary flex aspect-square size-8 shrink-0 items-center justify-center rounded-lg font-bold text-xs'>
                  {displayInitials}
                </div>
                <div className='grid flex-1 min-w-0 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden'>
                  <span className='truncate font-medium'>{displayName}</span>
                  <span className='text-muted-foreground truncate text-xs'>{user.email}</span>
                </div>
                <Icons.chevronsDown className='ml-auto size-4 shrink-0' />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className='w-(--anchor-width) min-w-56 rounded-lg'
                side='bottom'
                align='end'
                sideOffset={4}
              >
                <DropdownMenuGroup>
                  <DropdownMenuLabel className='p-0 font-normal'>
                    <div className='flex items-center gap-2 px-2 py-1.5 text-left text-sm'>
                      <div className='bg-primary/10 text-primary flex aspect-square size-8 items-center justify-center rounded-lg font-bold text-xs'>
                        {displayInitials}
                      </div>
                      <div className='grid flex-1 leading-tight'>
                        <span className='truncate font-semibold'>{displayName}</span>
                        <span className='text-muted-foreground truncate text-xs'>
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
                    Profil Saya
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
                    router.push('/login');
                    router.refresh();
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
