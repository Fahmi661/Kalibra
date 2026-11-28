'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import PageContainer from '@/components/layout/page-container';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  CardAction
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Icons } from '@/components/icons';
import {
  PimpinanBarGraph,
  PimpinanKategoriChart,
  TitikRawanKerusakanChart,
  LaporanBelumSelesaiChart
} from './components/pimpinan-charts';

export default function PimpinanDashboardPage() {
  return (
    <PageContainer>
      <div className='flex flex-1 flex-col space-y-6 pb-10'>
        {/* Welcome Header */}
        <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
          <div>
            <h2 className='text-2xl font-bold tracking-tight'>Dashboard Pimpinan</h2>
            <p className='text-muted-foreground text-sm'>
              Ringkasan eksekutif pemeliharaan fasilitas dan sarana prasarana Universitas Negeri Jakarta.
            </p>
          </div>
          <div className='flex items-center gap-2'>
            <Button
              variant='outline'
              render={<Link href='/pimpinan/laporan' aria-label='Laporan Fasilitas' />}
              size='sm'
            >
              <Icons.product className='mr-1.5 size-4' />
              Laporan Fasilitas
            </Button>
            <div className='hidden sm:inline-flex items-center gap-2 rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground'>
              <span className='size-2 rounded-full bg-emerald-500' />
              Sistem Aktif • Realtime Sync
            </div>
          </div>
        </div>

        {/* 4 Summary Cards - Total 248 */}
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          {[
            {
              desc: 'Total Laporan',
              val: '248',
              badge: (
                <Badge variant='outline'>
                  <Icons.trendingUp />
                  +12.5%
                </Badge>
              ),
              footer: 'Akumulasi laporan semester berjalan'
            },
            {
              desc: 'Menunggu Penugasan',
              val: '18',
              badge: <Badge variant='secondary'>Antrean</Badge>,
              footer: 'Memerlukan verifikasi & disposisi teknisi'
            },
            {
              desc: 'Sedang Diproses',
              val: '42',
              badge: <Badge variant='outline'>Dikerjakan</Badge>,
              footer: 'Penanganan aktif oleh teknisi lapangan'
            },
            {
              desc: 'Telah Selesai',
              val: '188',
              badge: (
                <Badge variant='default'>
                  <Icons.check />
                  75.8%
                </Badge>
              ),
              footer: 'Fasilitas berfungsi normal kembali'
            }
          ].map((item, idx) => (
            <motion.div
              key={item.desc}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.05 * idx,
                ease: [0.16, 1, 0.3, 1]
              }}
            >
              <Card className='h-full'>
                <CardHeader>
                  <CardDescription>{item.desc}</CardDescription>
                  <CardTitle className='text-2xl font-bold tabular-nums sm:text-3xl'>
                    {item.val}
                  </CardTitle>
                  <CardAction>{item.badge}</CardAction>
                </CardHeader>
                <CardFooter className='text-xs text-muted-foreground'>
                  {item.footer}
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Baris 1: Penanganan Bulanan (Bar) & Kategori Kerusakan (Donut) */}
        <div className='grid grid-cols-1 gap-4 lg:grid-cols-7'>
          <div className='col-span-1 lg:col-span-4'>
            <PimpinanBarGraph />
          </div>
          <div className='col-span-1 lg:col-span-3'>
            <PimpinanKategoriChart />
          </div>
        </div>

        {/* Baris 2: Titik Rawan Kerusakan (Peta Panas) & Laporan Belum Selesai (Grafik Area) */}
        <div className='grid grid-cols-1 gap-4 lg:grid-cols-7'>
          <div className='col-span-1 lg:col-span-4'>
            <TitikRawanKerusakanChart />
          </div>
          <div className='col-span-1 lg:col-span-3'>
            <LaporanBelumSelesaiChart />
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
