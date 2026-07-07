import { z } from 'zod';

// Regex pola validasi Indonesia
const phoneRegex = /^(\+62|0|62)[0-9]{9,14}$/;
const postalCodeRegex = /^[0-9]{5}$/;

export const addressSchema = z.object({
  label: z
    .string()
    .min(1, { message: 'Label alamat wajib diisi' })
    .min(3, { message: 'Label minimal harus 3 karakter (cth: Rumah, Kantor)' })
    .max(30, { message: 'Label maksimal 30 karakter' }),
  receiverName: z
    .string()
    .min(1, { message: 'Nama penerima wajib diisi' })
    .min(3, { message: 'Nama penerima minimal harus 3 karakter' })
    .max(50, { message: 'Nama penerima maksimal 50 karakter' }),
  phone: z
    .string()
    .min(1, { message: 'Nomor telepon wajib diisi' })
    .regex(phoneRegex, { message: 'Format nomor telepon tidak valid (misal: 08123... atau 628123...)' }),
  province: z
    .string()
    .min(1, { message: 'Provinsi wajib diisi' }),
  city: z
    .string()
    .min(1, { message: 'Kota/Kabupaten wajib diisi' }),
  district: z
    .string()
    .min(1, { message: 'Kecamatan wajib diisi' }),
  subdistrict: z
    .string()
    .min(1, { message: 'Kelurahan wajib diisi' }),
  postalCode: z
    .string()
    .min(1, { message: 'Kode pos wajib diisi' })
    .regex(postalCodeRegex, { message: 'Kode pos harus tepat berupa 5 digit angka' }),
  fullAddress: z
    .string()
    .min(1, { message: 'Alamat lengkap wajib diisi' })
    .min(10, { message: 'Alamat kurang lengkap, tuliskan detail minimal 10 karakter' })
    .max(250, { message: 'Alamat lengkap maksimal 250 karakter' }),
  notes: z
    .string()
    .max(150, { message: 'Catatan tambahan maksimal 150 karakter' })
    .optional()
    .or(z.literal('')), // Mengizinkan string kosong tanpa memicu eror validasi
});

// Infer type otomatis dari Zod Schema agar sinkron dengan model Address kamu
export type AddressFormValues = z.infer<typeof addressSchema>;