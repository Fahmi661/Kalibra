'use client';

import * as React from 'react';
import Link from 'next/link';
import PageContainer from '@/components/layout/page-container';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';
import { Icons } from '@/components/icons';
import { MOCK_LAPORAN, LaporanItem, StatusLaporan } from '@/lib/mock/unj-fix';
import ReportDetailDialog from '@/features/role-common/components/report-detail-dialog';
import { StatusBadge } from '@/features/role-common/components/status-badge';
import { toast } from 'sonner';

function renderStatusBadge(status: StatusLaporan) {
  return <StatusBadge status={status} />;
}

export default function LaporanDitugaskanPage() {
  const [tasks, setTasks] = React.useState<LaporanItem[]>(() =>
    MOCK_LAPORAN.filter((l) => l.teknisiNama.includes('Budi Santoso') || l.status === 'Menunggu')
  );

  const [search, setSearch] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState<string>('ALL');

  // Detail dialog
  const [selectedReport, setSelectedReport] = React.useState<LaporanItem | null>(null);
  const [detailOpen, setDetailOpen] = React.useState(false);

  // Update Status Dialog
  const [updateReport, setUpdateReport] = React.useState<LaporanItem | null>(null);
  const [updateOpen, setUpdateOpen] = React.useState(false);
  const [newStatus, setNewStatus] = React.useState<StatusLaporan>('Diproses');
  const [catatan, setCatatan] = React.useState('');
  const [updating, setUpdating] = React.useState(false);

  // Filtered tasks
  const filteredTasks = React.useMemo(() => {
    return tasks.filter((item) => {
      const matchSearch =
        item.judul.toLowerCase().includes(search.toLowerCase()) ||
        item.id.toLowerCase().includes(search.toLowerCase()) ||
        item.lokasi.toLowerCase().includes(search.toLowerCase());

      const matchStatus = statusFilter === 'ALL' || item.status === statusFilter;

      return matchSearch && matchStatus;
    });
  }, [tasks, search, statusFilter]);

  const handleRowClick = (item: LaporanItem) => {
    setSelectedReport(item);
    setDetailOpen(true);
  };

  const handleOpenUpdate = (e: React.MouseEvent, item: LaporanItem) => {
    e.stopPropagation();
    setUpdateReport(item);
    setNewStatus(item.status === 'Menunggu' ? 'Diproses' : item.status);
    setCatatan(item.catatanTeknisi || '');
    setUpdateOpen(true);
  };

  const handleSaveStatus = (e: React.FormEvent) => {
    e.preventDefault();
    if (!updateReport) return;

    setUpdating(true);
    setTimeout(() => {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === updateReport.id
            ? {
                ...t,
                status: newStatus,
                catatanTeknisi: catatan || (newStatus === 'Selesai' ? 'Perbaikan selesai dan diuji coba.' : 'Dalam penanganan teknisi.')
              }
            : t
        )
      );
      setUpdating(false);
      setUpdateOpen(false);
      toast.success('Status laporan berhasil diperbarui');
    }, 400);
  };

  return (
    <PageContainer>
      <div className='flex flex-1 flex-col space-y-6'>
        {/* Header */}
        <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
          <div>
            <h2 className='text-2xl font-bold tracking-tight'>Laporan Ditugaskan</h2>
            <p className='text-muted-foreground text-sm'>
              Kelola dan perbarui status penanganan kendala sarana prasarana yang ditugaskan kepada Anda.
            </p>
          </div>
          <div className='flex items-center gap-2'>
            <Badge variant='outline' className='text-xs'>
              {tasks.filter((t) => t.status !== 'Selesai').length} Tugas Berjalan
            </Badge>
            <Button
              variant='default'
              size='sm'
              render={<Link href='/teknisi/kanban' aria-label='Papan Progres Kanban' />}
            >
              <Icons.kanban className='mr-1.5 size-4' />
              Papan Progres
            </Button>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <Card>
          <CardHeader className='pb-3'>
            <div className='flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3'>
              {/* Search */}
              <div className='relative flex-1 max-w-sm'>
                <Icons.search className='absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground' />
                <Input
                  placeholder='Cari ID, kendala, atau lokasi...'
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className='pl-8.5 h-8 text-xs'
                />
              </div>

              {/* Status Filter Chips */}
              <div className='flex items-center gap-1.5 flex-wrap'>
                <Button
                  size='sm'
                  variant={statusFilter === 'ALL' ? 'default' : 'outline'}
                  onClick={() => setStatusFilter('ALL')}
                  className='h-7 text-xs px-2.5'
                >
                  Semua
                </Button>
                <Button
                  size='sm'
                  variant={statusFilter === 'Menunggu' ? 'default' : 'outline'}
                  onClick={() => setStatusFilter('Menunggu')}
                  className='h-7 text-xs px-2.5'
                >
                  Menunggu
                </Button>
                <Button
                  size='sm'
                  variant={statusFilter === 'Diproses' ? 'default' : 'outline'}
                  onClick={() => setStatusFilter('Diproses')}
                  className='h-7 text-xs px-2.5'
                >
                  Diproses
                </Button>
                <Button
                  size='sm'
                  variant={statusFilter === 'Selesai' ? 'default' : 'outline'}
                  onClick={() => setStatusFilter('Selesai')}
                  className='h-7 text-xs px-2.5'
                >
                  Selesai
                </Button>
              </div>
            </div>
          </CardHeader>

          {/* Table */}
          <CardContent className='p-0 overflow-x-auto'>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className='w-[130px]'>ID Laporan</TableHead>
                  <TableHead>Kendala Sarana</TableHead>
                  <TableHead>Lokasi & Ruang</TableHead>
                  <TableHead>Tanggal Masuk</TableHead>
                  <TableHead>Status Saat Ini</TableHead>
                  <TableHead className='text-right'>Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTasks.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className='h-24 text-center text-sm text-muted-foreground'>
                      Tidak ada tugas yang sesuai dengan kriteria pencarian.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredTasks.map((item) => (
                    <TableRow
                      key={item.id}
                      onClick={() => handleRowClick(item)}
                      className='cursor-pointer hover:bg-muted/50 transition-colors'
                    >
                      <TableCell className='font-mono text-xs font-semibold'>
                        {item.id}
                      </TableCell>
                      <TableCell className='font-medium max-w-[260px] truncate'>
                        {item.judul}
                      </TableCell>
                      <TableCell className='text-xs text-muted-foreground'>
                        {item.lokasi}
                      </TableCell>
                      <TableCell className='text-xs text-muted-foreground whitespace-nowrap'>
                        {item.tanggal}
                      </TableCell>
                      <TableCell>{renderStatusBadge(item.status)}</TableCell>
                      <TableCell className='text-right' onClick={(e) => e.stopPropagation()}>
                        <Button
                          size='sm'
                          variant='outline'
                          className='h-7 text-xs px-2.5'
                          onClick={(e) => handleOpenUpdate(e, item)}
                        >
                          <Icons.edit className='mr-1 size-3.5' />
                          Update Status
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>

          <CardFooter className='border-t py-3 text-xs text-muted-foreground flex justify-between items-center'>
            <span>Menampilkan {filteredTasks.length} dari {tasks.length} daftar tugas</span>
            <span className='italic'>Klik baris untuk melihat riwayat deskripsi lengkap</span>
          </CardFooter>
        </Card>
      </div>

      {/* Detail Dialog */}
      <ReportDetailDialog
        report={selectedReport}
        open={detailOpen}
        onOpenChange={setDetailOpen}
      />

      {/* Update Status Dialog per Spec */}
      <Dialog open={updateOpen} onOpenChange={setUpdateOpen}>
        <DialogContent className='sm:max-w-md'>
          <form onSubmit={handleSaveStatus}>
            <DialogHeader className='text-left space-y-1'>
              <DialogTitle className='text-base font-semibold'>Update Status Pengerjaan</DialogTitle>
              <DialogDescription className='text-xs'>
                Perbarui kemajuan penanganan fasilitas lapangan dan sampaikan catatan teknis.
              </DialogDescription>
            </DialogHeader>

            {updateReport && (
              <div className='space-y-4 py-3'>
                {/* Summary */}
                <div className='rounded-lg border bg-muted/30 p-2.5 text-xs space-y-0.5'>
                  <span className='font-mono font-semibold text-muted-foreground'>
                    {updateReport.id}
                  </span>
                  <p className='font-semibold text-foreground truncate'>{updateReport.judul}</p>
                  <p className='text-muted-foreground'>{updateReport.lokasi}</p>
                </div>

                {/* Status Selection (Diproses / Selesai) */}
                <div className='space-y-1.5 text-left'>
                  <Label htmlFor='statusPilihan'>Status Penanganan Baru <span className='text-destructive'>*</span></Label>
                  <NativeSelect
                    id='statusPilihan'
                    className='w-full'
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as StatusLaporan)}
                  >
                    <NativeSelectOption value='Diproses'>
                      Diproses (Sedang Dikerjakan di Lapangan)
                    </NativeSelectOption>
                    <NativeSelectOption value='Selesai'>
                      Selesai (Perbaikan Tuntas & Normal)
                    </NativeSelectOption>
                  </NativeSelect>
                </div>

                {/* Catatan Pengerjaan Teknisi */}
                <div className='space-y-1.5 text-left'>
                  <Label htmlFor='catatanTeknisi'>Catatan / Tindakan Perbaikan</Label>
                  <Textarea
                    id='catatanTeknisi'
                    rows={3}
                    placeholder='Contoh: Pembersihan filter indoor dan penambahan gas freon R32 selesai dilakukan...'
                    value={catatan}
                    onChange={(e) => setCatatan(e.target.value)}
                  />
                  <p className='text-[11px] text-muted-foreground'>
                    Catatan ini akan dapat dibaca oleh Pimpinan dan Pelapor.
                  </p>
                </div>
              </div>
            )}

            <DialogFooter className='gap-2 pt-2'>
              <Button
                type='button'
                variant='outline'
                size='sm'
                onClick={() => setUpdateOpen(false)}
                disabled={updating}
              >
                Batal
              </Button>
              <Button type='submit' size='sm' disabled={updating}>
                {updating ? (
                  <>
                    <Icons.spinner className='mr-1.5 size-3.5 animate-spin' />
                    Menyimpan...
                  </>
                ) : (
                  'Simpan Status'
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </PageContainer>
  );
}
