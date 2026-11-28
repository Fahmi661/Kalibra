'use client';

import * as React from 'react';
import Link from 'next/link';
import PageContainer from '@/components/layout/page-container';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  CardAction
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { Icons } from '@/components/icons';
import { MOCK_LAPORAN, LaporanItem } from '@/lib/mock/unj-fix';
import ReportDetailDialog from '@/features/role-common/components/report-detail-dialog';
import { StatusBadge } from '@/features/role-common/components/status-badge';

function renderStatusBadge(status: LaporanItem['status']) {
  return <StatusBadge status={status} />;
}

export default function TeknisiDashboardPage() {
  const [selectedReport, setSelectedReport] = React.useState<LaporanItem | null>(null);
  const [detailOpen, setDetailOpen] = React.useState(false);

  // Filter laporan yang ditugaskan ke Teknisi (Budi Santoso) atau umum
  const myTasks = MOCK_LAPORAN.filter(
    (l) => l.teknisiNama.includes('Budi Santoso') || l.status === 'Menunggu'
  );

  const ditugaskan = myTasks.filter((t) => t.status === 'Menunggu').length;
  const dikerjakan = myTasks.filter((t) => t.status === 'Diproses').length;
  const selesai = myTasks.filter((t) => t.status === 'Selesai').length;

  const handleRowClick = (item: LaporanItem) => {
    setSelectedReport(item);
    setDetailOpen(true);
  };

  return (
    <PageContainer>
      <div className='flex flex-1 flex-col space-y-6'>
        {/* Header */}
        <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
          <div>
            <h2 className='text-2xl font-bold tracking-tight'>Dashboard Teknisi</h2>
            <p className='text-muted-foreground text-sm'>
              Ringkasan disposisi dan tugas perbaikan fasilitas sarana prasarana kampus UNJ.
            </p>
          </div>
          <div className='flex items-center gap-2'>
            <Button render={<Link href='/teknisi/tugas' aria-label='Kelola Laporan Ditugaskan' />} size='sm'>
              <Icons.clipboardCheck className='mr-1.5 size-4' />
              Kelola Laporan Ditugaskan
            </Button>
          </div>
        </div>

        {/* 3 Summary Cards per Spec */}
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
          <Card>
            <CardHeader>
              <CardDescription>Ditugaskan (Antrean)</CardDescription>
              <CardTitle className='text-2xl font-bold tabular-nums sm:text-3xl'>
                {ditugaskan}
              </CardTitle>
              <CardAction>
                <Badge variant='secondary'>
                  Menunggu
                </Badge>
              </CardAction>
            </CardHeader>
            <CardFooter className='text-xs text-muted-foreground'>
              Perlu dilakukan survei dan pengecekan lokasi
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardDescription>Sedang Dikerjakan</CardDescription>
              <CardTitle className='text-2xl font-bold tabular-nums sm:text-3xl'>
                {dikerjakan}
              </CardTitle>
              <CardAction>
                <Badge variant='outline'>
                  Diproses
                </Badge>
              </CardAction>
            </CardHeader>
            <CardFooter className='text-xs text-muted-foreground'>
              Dalam penanganan teknisi aktif di lapangan
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardDescription>Selesai Diperbaiki</CardDescription>
              <CardTitle className='text-2xl font-bold tabular-nums sm:text-3xl'>
                {selesai}
              </CardTitle>
              <CardAction>
                <Badge variant='default'>
                  <Icons.check />
                  Selesai
                </Badge>
              </CardAction>
            </CardHeader>
            <CardFooter className='text-xs text-muted-foreground'>
              Pekerjaan selesai dan fungsi normal kembali
            </CardFooter>
          </Card>
        </div>

        {/* Tabel Tugas Terbaru */}
        <Card>
          <CardHeader>
            <div className='flex items-center justify-between'>
              <div>
                <CardTitle className='text-base font-semibold'>Tugas Penanganan Terbaru</CardTitle>
                <CardDescription className='text-xs'>
                  Daftar laporan yang memerlukan tindakan dan penanganan teknis.
                </CardDescription>
              </div>
              <Button variant='ghost' size='sm' render={<Link href='/teknisi/tugas' aria-label='Buka Semua Tugas' />}>
                Buka Semua Tugas
                <Icons.chevronRight className='ml-1 size-3.5' />
              </Button>
            </div>
          </CardHeader>
          <CardContent className='p-0 overflow-x-auto'>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className='w-[130px]'>ID Laporan</TableHead>
                  <TableHead>Kendala Sarana</TableHead>
                  <TableHead>Kategori</TableHead>
                  <TableHead>Lokasi & Ruang</TableHead>
                  <TableHead>Tanggal Lapor</TableHead>
                  <TableHead className='text-right'>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {myTasks.map((item) => (
                  <TableRow
                    key={item.id}
                    onClick={() => handleRowClick(item)}
                    className='cursor-pointer hover:bg-muted/50 transition-colors'
                  >
                    <TableCell className='font-mono text-xs font-semibold'>
                      {item.id}
                    </TableCell>
                    <TableCell className='font-medium max-w-[240px] truncate'>
                      {item.judul}
                    </TableCell>
                    <TableCell>
                      <Badge variant='outline' className='text-xs font-normal'>
                        {item.kategori}
                      </Badge>
                    </TableCell>
                    <TableCell className='text-xs text-muted-foreground'>
                      {item.lokasi}
                    </TableCell>
                    <TableCell className='text-xs text-muted-foreground whitespace-nowrap'>
                      {item.tanggal}
                    </TableCell>
                    <TableCell className='text-right'>
                      {renderStatusBadge(item.status)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
          <CardFooter className='border-t py-3 text-xs text-muted-foreground flex justify-between items-center'>
            <span>Menampilkan antrean tugas aktif teknisi BPU</span>
            <span className='italic'>Klik baris untuk membuka rincian penugasan</span>
          </CardFooter>
        </Card>
      </div>

      <ReportDetailDialog
        report={selectedReport}
        open={detailOpen}
        onOpenChange={setDetailOpen}
      />
    </PageContainer>
  );
}
