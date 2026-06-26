import { z } from 'zod';

export const searchSchema = z.object({
  query: z.string().trim().min(1, 'Kata kunci tidak boleh kosong'),
});

export type SearchFormInput = z.infer<typeof searchSchema>;