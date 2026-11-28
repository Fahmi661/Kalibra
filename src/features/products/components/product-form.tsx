'use client';

import { Button } from '@/components/ui/button';
import { LoadingButton } from '@/components/ui/loading-button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FieldGroup } from '@/components/ui/field';
import { useAppForm } from '@/lib/form';
import { categoryOptions } from '@/features/products/constants/product-options';
import { productSchema, type ProductFormValues } from '@/features/products/schemas/product';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { createProductMutation, updateProductMutation } from '../api/mutations';
import type { Product } from '../api/types';

const URGENSI_FIELD_OPTIONS = [
  { label: 'Rendah — Tidak mendesak, penanganan berkala', value: 'Rendah' },
  { label: 'Sedang — Kendala operasional non-kritis (Default)', value: 'Sedang' },
  { label: 'Tinggi — Mengganggu kegiatan belajar mengajar', value: 'Tinggi' },
  { label: 'Darurat — Bahaya keselamatan / operasional lumpuh', value: 'Darurat' }
];

export default function ProductForm({
  initialData,
  pageTitle
}: {
  initialData: Product | null;
  pageTitle: string;
}) {
  const router = useRouter();
  const isEdit = !!initialData;

  const createMutation = useMutation({
    ...createProductMutation,
    onSuccess: () => {
      toast.success('Laporan fasilitas berhasil ditambahkan');
      router.push('/dashboard/product');
    },
    onError: () => {
      toast.error('Gagal membuat data laporan. Coba lagi.');
    }
  });

  const updateMutation = useMutation({
    ...updateProductMutation,
    onSuccess: () => {
      toast.success('Verifikasi & prioritas laporan berhasil diperbarui');
      router.push('/dashboard/product');
    },
    onError: () => {
      toast.error('Gagal memperbarui data laporan. Coba lagi.');
    }
  });

  const form = useAppForm({
    defaultValues: {
      image: undefined,
      name: initialData?.name ?? '',
      category: initialData?.category ?? '',
      price: initialData?.price ?? 1,
      prioritas: initialData?.prioritas ?? 'Sedang',
      description: initialData?.description ?? ''
    } as ProductFormValues,
    validators: {
      onSubmit: productSchema
    },
    onSubmit: ({ value }) => {
      const payload = {
        name: value.name,
        category: value.category,
        price: value.price!,
        prioritas: value.prioritas,
        description: value.description
      };

      if (isEdit) {
        updateMutation.mutate({ id: initialData.id, values: payload });
      } else {
        createMutation.mutate(payload);
      }
    }
  });

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <Card className='mx-auto w-full max-w-3xl'>
      <CardHeader>
        <CardTitle className='text-left text-2xl font-bold'>{pageTitle}</CardTitle>
      </CardHeader>
      <CardContent>
        <form
          className='space-y-8'
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
        >
          <FieldGroup>
            <form.AppField
              name='image'
              children={(field) => (
                <field.FileUploadField
                  label='Foto Bukti Fasilitas'
                  description='Unggah foto dokumentasi kerusakan (JPG, PNG, WebP maks. 5MB)'
                  maxSize={5 * 1024 * 1024}
                  maxFiles={4}
                />
              )}
            />

            <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
              <form.AppField
                name='name'
                children={(field) => (
                  <field.TextField
                    label='Nama Fasilitas & Lokasi'
                    required
                    placeholder='Contoh: AC Split Gedung Dewi Sartika Lt. 4'
                  />
                )}
              />

              <form.AppField
                name='category'
                children={(field) => (
                  <field.SelectField
                    label='Kategori Kerusakan'
                    required
                    options={categoryOptions}
                    placeholder='Pilih kategori'
                  />
                )}
              />

              <form.AppField
                name='prioritas'
                children={(field) => (
                  <field.SelectField
                    label='Tingkat Urgensi (Kewenangan SuperAdmin)'
                    required
                    options={URGENSI_FIELD_OPTIONS}
                    placeholder='Tetapkan tingkat urgensi'
                  />
                )}
              />

              <form.AppField
                name='price'
                children={(field) => (
                  <field.TextField
                    label='Total Reports'
                    required
                    type='number'
                    min={1}
                    step={1}
                    placeholder='Masukkan jumlah laporan'
                  />
                )}
              />
            </div>

            <form.AppField
              name='description'
              children={(field) => (
                <field.TextareaField
                  label='Deskripsi Kerusakan'
                  required
                  placeholder='Masukkan rincian kendala fasilitas...'
                  maxLength={500}
                  rows={4}
                />
              )}
            />
          </FieldGroup>

          <div className='flex justify-end gap-2'>
            <Button type='button' variant='outline' onClick={() => router.back()}>
              Batal
            </Button>
            <LoadingButton loading={isPending} type='submit'>
              {isEdit ? 'Simpan Verifikasi & Urgensi' : 'Tambah Laporan'}
            </LoadingButton>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
