
import * as z from 'zod';

export const personalInfoSchema = z.object({
  firstName: z.string().min(2, { message: 'Nama depan minimal 2 karakter' }).max(15),
  lastName: z.string().min(2, { message: 'Nama belakang minimal 2 karakter' }).max(15),
  email: z.string().email({ message: 'Format alamat email tidak valid' }),
  phone: z.string()
    .min(10, { message: 'Nomor telepon minimal 10 digit' })
    .max(15, { message: 'Nomor telepon maksimal 15 digit' })
    .regex(/^[0-9]+$/, { message: 'Nomor telepon hanya boleh berisi angka' }),
  genderPreference: z.enum(['men', 'women', "other"], 'Silakan pilih preferensi gaya'),
  sizePreference: z.enum(['s', 'm', 'l', 'xl', "xxl"], 'Silakan pilih ukuran'),
});

// Infer tipe data TypeScript otomatis dari Zod Schema
export type PersonalInfoFormValues = z.infer<typeof personalInfoSchema>;


export const securitySchema = z.object({
  currentPass: z.string().min(1, { message: 'Kata sandi saat ini wajib diisi' }),
  newPass: z.string().min(8, { message: 'Kata sandi baru minimal harus 8 karakter' }),
  confirmPass: z.string().min(1, { message: 'Konfirmasi kata sandi wajib diisi' }),
}).refine((data) => data.newPass === data.confirmPass, {
  message: 'Konfirmasi kata sandi tidak cocok',
  path: ['confirmPass'], // Pesan error dialirkan tepat di bawah input confirmPass
});

// Infer tipe data TypeScript otomatis dari Zod Schema
export type SecurityFormValues = z.infer<typeof securitySchema>;