import * as z from 'zod';

export const contactSchema = z.object({
  name: z
    .string()
    .min(1, { message: 'Nama lengkap wajib diisi' })
    .min(3, { message: 'Nama minimal 3 karakter' }),
  email: z
    .string()
    .min(1, { message: 'Email wajib diisi' })
    .email({ message: 'Format email tidak valid' }),
  subject: z
    .string()
    .min(1, { message: 'Subjek pesan wajib diisi' })
    .min(5, { message: 'Subjek minimal 5 karakter' }),
  message: z
    .string()
    .min(1, { message: 'Pesan tidak boleh kosong' })
    .min(10, { message: 'Pesan minimal 10 karakter' }),
});

export type ContactInput = z.infer<typeof contactSchema>;