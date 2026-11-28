import * as React from 'react';
import { Badge } from '@/components/ui/badge';
import type { StatusLaporan } from '@/lib/mock/unj-fix';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: StatusLaporan | string;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const variant =
    status === 'Selesai'
      ? 'default'
      : status === 'Ditolak'
        ? 'destructive'
        : status === 'Menunggu'
          ? 'secondary'
          : 'outline';

  return (
    <Badge
      variant={variant}
      className={cn(
        'w-[84px] justify-center text-center font-medium shrink-0',
        className
      )}
    >
      {status}
    </Badge>
  );
}

export default StatusBadge;
