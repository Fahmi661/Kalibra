'use client';

import { Badge } from '@/components/ui/badge';
import { DataTableColumnHeader } from '@/components/data-table/data-table-column-header';
import type { User } from '../../api/types';
import type { ColumnDef } from '@tanstack/react-table';
import type { DataTableFeatures } from '@/lib/data-table-features';
import { Icons } from '@/components/icons';
import { CellAction } from './cell-action';
import { ROLE_OPTIONS } from './options';
import { cn } from '@/lib/utils';

function getRoleBadgeVariant(role: string) {
  if (role.includes('Mahasiswa')) {
    return 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400';
  }
  if (role.includes('Dosen') || role.includes('Staf')) {
    return 'border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-400';
  }
  if (role.includes('Teknisi')) {
    return 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400';
  }
  if (role.includes('Pimpinan')) {
    return 'border-purple-500/30 bg-purple-500/10 text-purple-700 dark:text-purple-400';
  }
  return 'border-muted-foreground/30 bg-muted text-foreground';
}

export const columns: ColumnDef<DataTableFeatures, User>[] = [
  {
    id: 'name',
    accessorFn: (row) => `${row.first_name} ${row.last_name}`,
    header: ({ column }) => <DataTableColumnHeader column={column} label='Nama & Identitas' />,
    cell: ({ row }) => {
      const isStudent = row.original.role.includes('Mahasiswa');
      return (
        <div className='flex flex-col gap-0.5 py-0.5'>
          <div className='flex items-center gap-1.5'>
            <span className='font-semibold text-foreground text-sm'>
              {row.original.first_name} {row.original.last_name}
            </span>
            {row.original.nim && (
              <span className='inline-flex items-center rounded px-1.5 py-0.2 text-[10px] font-mono font-medium bg-muted border text-muted-foreground'>
                {isStudent ? `NIM ${row.original.nim}` : row.original.nim}
              </span>
            )}
          </div>
          <div className='flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground'>
            <span>{row.original.email}</span>
            {row.original.prodi && (
              <>
                <span>•</span>
                <span className='text-muted-foreground/80 font-normal'>{row.original.prodi}</span>
              </>
            )}
          </div>
        </div>
      );
    },
    meta: {
      label: 'Nama & Identitas',
      placeholder: 'Cari nama, NIM, atau prodi...',
      variant: 'text' as const,
      icon: Icons.text
    },
    enableColumnFilter: true
  },
  {
    accessorKey: 'phone',
    header: 'KONTAK / NO. HP',
    cell: ({ cell }) => (
      <span className='font-mono text-xs text-muted-foreground'>
        {cell.getValue<string>()}
      </span>
    )
  },
  {
    id: 'role',
    accessorKey: 'role',
    enableSorting: false,
    header: ({ column }) => <DataTableColumnHeader column={column} label='Peran (Role)' />,
    cell: ({ cell }) => {
      const roleStr = cell.getValue<User['role']>() || '';
      return (
        <Badge
          variant='outline'
          className={cn('text-xs font-medium border select-none', getRoleBadgeVariant(roleStr))}
        >
          {roleStr}
        </Badge>
      );
    },
    enableColumnFilter: true,
    meta: {
      label: 'Role',
      variant: 'multiSelect' as const,
      options: ROLE_OPTIONS
    }
  },
  {
    accessorKey: 'status',
    header: 'STATUS',
    cell: ({ cell }) => {
      const status = cell.getValue<User['status']>();
      const isActive = status === 'Active' || status === 'Aktif';
      return (
        <Badge
          variant={isActive ? 'default' : 'secondary'}
          className={cn(
            'w-[76px] justify-center text-center font-medium shrink-0 text-xs',
            isActive && 'bg-emerald-600 hover:bg-emerald-600 text-white dark:bg-emerald-500'
          )}
        >
          {isActive ? 'Aktif' : 'Nonaktif'}
        </Badge>
      );
    }
  },
  {
    id: 'actions',
    cell: ({ row }) => <CellAction data={row.original} />
  }
];
