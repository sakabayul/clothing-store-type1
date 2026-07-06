import * as z from 'zod';

export const addressFormSchema = z.object({
  label: z
    .string()
    .min(3, { message: 'Label alamat minimal 3 karakter (cth: Rumah, Kantor)' })
    .max(30, { message: 'Label terlalu panjang' }),
  type: z.enum(['HOME', 'OFFICE', 'OTHER'], 'Silakan pilih tipe lokasi'),
  receiverName: z
    .string()
    .min(2, { message: 'Nama penerima minimal 2 karakter' })
    .max(50, { message: 'Nama penerima maksimal 50 karakter' }),
  phone: z
    .string()
    .min(10, { message: 'Nomor HP minimal 10 digit' })
    .max(14, { message: 'Nomor HP maksimal 14 digit' })
    .regex(/^(08|628)[0-9]+$/, { message: 'Format nomor HP Indonesia tidak valid (harus diawali 08 atau 628)' }),
  cityId: z.string().min(1, { message: 'Silakan pilih kota atau kabupaten' }),
  postalCode: z
    .string()
    .length(5, { message: 'Kode pos harus tepat 5 digit angka' })
    .regex(/^[0-9]+$/, { message: 'Kode pos hanya boleh berisi angka' }),
  fullAddress: z
    .string()
    .min(10, { message: 'Tuliskan alamat lengkap minimal 10 karakter agar kurir mudah menemukan lokasi' })
    .max(250, { message: 'Alamat lengkap maksimal 250 karakter' }),
  notes: z.string().max(100, { message: 'Catatan kurir maksimal 100 karakter' }).optional(),
});

export type AddressFormValues = z.infer<typeof addressFormSchema>;