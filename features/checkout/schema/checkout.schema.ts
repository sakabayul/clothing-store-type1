import { z } from 'zod';

// 1. Definisikan regex untuk pola Indonesia (opsional, sesuaikan kebutuhan)
const phoneRegex = /^(\+62|0)[0-9]{9,13}$/;
const postalCodeRegex = /^[0-9]{5}$/;

// 2. Buat Zod Schema
export const addressSchema = z.object({
  fullName: z
    .string()
    .min(1, { message: 'Nama lengkap wajib diisi' })
    .min(3, { message: 'Nama minimal harus 3 karakter' }),
  phone: z
    .string()
    .min(1, { message: 'Nomor telepon wajib diisi' })
    .regex(phoneRegex, { message: 'Format nomor telepon tidak valid (misal: 08123... atau +628123...)' }),
  street: z
    .string()
    .min(1, { message: 'Alamat rumah wajib diisi' })
    .min(10, { message: 'Alamat kurang lengkap, tuliskan nama jalan minimal 10 karakter' }),
  city: z
    .string()
    .min(1, { message: 'Kota wajib diisi' }),
  postalCode: z
    .string()
    .min(1, { message: 'Kode pos wajib diisi' })
    .regex(postalCodeRegex, { message: 'Kode pos harus berupa 5 digit angka' }),
  province: z
    .string()
    .min(1, { message: 'Provinsi wajib diisi' }),
});

// Infer type otomatis dari Zod Schema agar sinkron dengan model Address kamu
export type AddressInput = z.infer<typeof addressSchema>;