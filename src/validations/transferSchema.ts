import { z } from 'zod';

export const transferSchema = z.object({
    senderId: z.coerce.number().int("senderId harus berupa angka"),
    receiverId: z.coerce.number().int("receiverId harus berupa angka"),
    amount: z.coerce.number().positive("Amount wajib lebih dari 0"), 
});