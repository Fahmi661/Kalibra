import PageContainer from '@/components/layout/page-container';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardFooter
} from '@/components/ui/card';
import { Icons } from '@/components/icons';
import { getSystemMetrics } from '@/lib/laporan-stats';
import Link from 'next/link';
import React from 'react';

export default function OverViewLayout({
  sales,
  pie_stats,
  bar_stats,
  area_stats
}: {
  sales: React.ReactNode;
  pie_stats: React.ReactNode;
  bar_stats: React.ReactNode;
  area_stats: React.ReactNode;
}) {
  const metrics = getSystemMetrics();

  return (
    <PageContainer>
      <div className='flex flex-1 flex-col space-y-4'>
        {/* Clean Template Header with KALIBRA Identity */}
        <div className='flex items-center justify-between'>
          <div>
            <h2 className='text-2xl font-bold tracking-tight'>Overview Fasilitas UNJ</h2>
            <p className='text-muted-foreground text-sm'>
              Rekapitulasi pelaporan dan penanganan sarana prasarana kampus.
            </p>
          </div>
          <div className='hidden items-center space-x-2 md:flex'>
            <Button
              render={<Link href='/dashboard/forms/basic' aria-label='Buat Laporan' />}
              size='sm'
            >
              <Icons.add className='mr-1.5 size-4' />
              Buat Laporan
            </Button>
          </div>
        </div>

        {/* 4 Standard Template Stat Cards with shadcn @container/card styling */}
        <div className='*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs md:grid-cols-2 lg:grid-cols-4'>
          {/* Card 1: Total Laporan */}
          <Card className='@container/card'>
            <CardHeader>
              <CardDescription>Total Laporan</CardDescription>
              <CardTitle className='text-2xl font-semibold tabular-nums @[250px]/card:text-3xl'>
                1.248
              </CardTitle>
              <CardAction>
                <Badge variant='outline'>
                  <Icons.trendingUp className='size-3.5' />
                  +12.5%
                </Badge>
              </CardAction>
            </CardHeader>
            <CardFooter className='flex-col items-start gap-1.5 text-sm'>
              <div className='line-clamp-1 flex gap-2 font-medium'>
                Laporan civitas kampus <Icons.trendingUp className='size-4' />
              </div>
              <div className='text-muted-foreground'>Total periode semester berjalan</div>
            </CardFooter>
          </Card>

          {/* Card 2: Sedang Dikerjakan */}
          <Card className='@container/card'>
            <CardHeader>
              <CardDescription>Sedang Dikerjakan</CardDescription>
              <CardTitle className='text-2xl font-semibold tabular-nums @[250px]/card:text-3xl'>
                42
              </CardTitle>
              <CardAction>
                <Badge variant='outline'>Aktif</Badge>
              </CardAction>
            </CardHeader>
            <CardFooter className='flex-col items-start gap-1.5 text-sm'>
              <div className='line-clamp-1 flex gap-2 font-medium'>
                Teknisi di lapangan <Icons.clock className='size-4' />
              </div>
              <div className='text-muted-foreground'>Prioritas sarana belajar</div>
            </CardFooter>
          </Card>

          {/* Card 3: Selesai Ditangani */}
          <Card className='@container/card'>
            <CardHeader>
              <CardDescription>Laporan Selesai</CardDescription>
              <CardTitle className='text-2xl font-semibold tabular-nums @[250px]/card:text-3xl'>
                1.186
              </CardTitle>
              <CardAction>
                <Badge variant='outline'>
                  <Icons.trendingUp className='size-3.5' />
                  95.0%
                </Badge>
              </CardAction>
            </CardHeader>
            <CardFooter className='flex-col items-start gap-1.5 text-sm'>
              <div className='line-clamp-1 flex gap-2 font-medium'>
                Penyelesaian tinggi <Icons.trendingUp className='size-4' />
              </div>
              <div className='text-muted-foreground'>Rata-rata 1-2 hari kerja</div>
            </CardFooter>
          </Card>

          {/* Card 4: Indeks Kepuasan Civitas */}
          <Card className='@container/card'>
            <CardHeader>
              <CardDescription>Indeks Kepuasan</CardDescription>
              <CardTitle className='text-2xl font-semibold tabular-nums @[250px]/card:text-3xl whitespace-nowrap'>
                {metrics.satisfaction.averageRating.toFixed(1)}{' '}
                <span className='text-sm font-normal text-muted-foreground'>/ 5.0</span>
              </CardTitle>
              <CardAction>
                <Badge variant='outline'>
                  <Icons.star className='size-3.5 text-amber-500 fill-amber-500' />
                  {metrics.satisfaction.csatPercentage}%
                </Badge>
              </CardAction>
            </CardHeader>
            <CardFooter className='flex-col items-start gap-1.5 text-sm'>
              <div className='line-clamp-1 flex w-full items-center justify-between gap-2 font-medium'>
                <span>Umpan balik civitas</span>
                <Link href='/dashboard/kepuasan' className='text-xs text-primary hover:underline'>
                  Lihat Ulasan
                </Link>
              </div>
              <div className='text-muted-foreground'>
                Berdasarkan {metrics.satisfaction.totalReviews} ulasan terverifikasi
              </div>
            </CardFooter>
          </Card>
        </div>

        {/* Parallel Routes Grid - Exact original layout */}
        <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-7'>
          <div className='col-span-4'>{bar_stats}</div>
          <div className='col-span-4 md:col-span-3'>{sales}</div>
          <div className='col-span-4'>{area_stats}</div>
          <div className='col-span-4 min-h-0 md:col-span-3'>{pie_stats}</div>
        </div>
      </div>
    </PageContainer>
  );
}
