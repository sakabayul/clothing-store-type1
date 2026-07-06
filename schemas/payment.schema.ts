import * as z from 'zod';

export const paymentCardSchema = z.object({
  cardNumber: z
    .string()
    .min(1, { message: 'Nomor kartu wajib diisi' })
    .transform((val) => val.replace(/\s+/g, '')) // Hapus spasi dari input user
    .pipe(
      z.string()
        .length(16, { message: 'Nomor kartu harus berisi 16 digit angka' })
        .regex(/^[0-9]+$/, { message: 'Nomor kartu hanya boleh berisi angka' })
    ),
  cardName: z
    .string()
    .min(3, { message: 'Nama pemilik kartu minimal 3 karakter' })
    .max(50, { message: 'Nama terlalu panjang' })
    .regex(/^[a-zA-Z\s]+$/, { message: 'Nama hanya boleh berisi huruf' }),
  expiry: z
    .string()
    .min(1, { message: 'Masa berlaku wajib diisi' })
    .regex(/^(0[1-2]|1[0-2])\/?([0-9]{2})$/, { message: 'Format masa berlaku harus MM/YY (Contoh: 12/28)' }),
  cvv: z
    .string()
    .min(1, { message: 'CVV wajib diisi' })
    .length(3, { message: 'CVV harus tepat 3 digit' })
    .regex(/^[0-9]+$/, { message: 'CVV hanya boleh berisi angka' }),
});

export type PaymentCardFormValues = z.infer<typeof paymentCardSchema>;