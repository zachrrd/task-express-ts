import {z} from 'zod';

export const createProductSchema = z.object({
    name: z.string().min(3, "Nama produk minimal 3 karakter"),
    price: z.coerce.number().positive("Harga harus berupa angka positif"),
    description: z.string().optional(),
    userId: z.coerce.number().int("userId harus berupa angka bulat"),
})