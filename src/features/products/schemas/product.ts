import * as z from 'zod';

const MAX_FILE_SIZE = 5_000_000;
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

export const productSchema = z.object({
  image: z
    .any()
    .refine((files) => files?.length == 1, 'Image is required.')
    .refine((files) => files?.[0]?.size <= MAX_FILE_SIZE, 'Max file size is 5MB.')
    .refine(
      (files) => ACCEPTED_IMAGE_TYPES.includes(files?.[0]?.type),
      '.jpg, .jpeg, .png and .webp files are accepted.'
    ),
  name: z.string().min(2, 'Nama fasilitas minimal 2 karakter.'),
  category: z.string().min(1, 'Silakan pilih kategori kerusakan.'),
  price: z.number({ message: 'Total Reports wajib diisi.' }),
  prioritas: z.enum(['Rendah', 'Sedang', 'Tinggi', 'Darurat']),
  description: z.string().min(10, 'Deskripsi minimal 10 karakter.')
});

export type ProductFormValues = {
  image: File[] | undefined;
  name: string;
  category: string;
  price: number | undefined;
  prioritas: 'Rendah' | 'Sedang' | 'Tinggi' | 'Darurat';
  description: string;
};
