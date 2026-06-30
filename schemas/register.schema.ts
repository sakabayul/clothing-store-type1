import * as z from 'zod';

export const registerSchema = z.object({
  fullName: z
    .string()
    .min(3, { message: "Nama lengkap minimal harus terdiri dari 3 karakter." })
    .max(50, { message: "Nama lengkap maksimal 50 karakter." }),
  email: z
    .string()
    .min(1, { message: "Email tidak boleh kosong." })
    .email({ message: "Format email yang Anda masukkan tidak valid." }),
  password: z
    .string()
    .min(8, { message: "Kata sandi minimal harus 8 karakter." })
    .regex(/[A-Z]/, { message: "Kata sandi harus mengandung minimal satu huruf kapital." })
    .regex(/[0-9]/, { message: "Kata sandi harus mengandung minimal satu angka." }),
  confirmPassword: z
    .string()
    .min(1, { message: "Konfirmasi kata sandi wajib diisi." }),
}).refine((data) => data.password === data.confirmPassword, {
  path: ["confirmPassword"],
  message: "Kata sandi yang Anda masukkan tidak cocok.",
})

export type RegisterFormValues = z.infer<typeof registerSchema>