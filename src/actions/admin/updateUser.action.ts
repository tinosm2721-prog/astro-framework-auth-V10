import { defineAction } from 'astro:actions';
import { z } from 'zod';
import { db, User } from 'astro:db';
import { eq } from 'astro:db';

export const updateUser = defineAction({
  input: z.object({
    id: z.string(),
    name: z.string().min(1),
    email: z.string().email(),
    phone: z.string().optional(),
    address: z.string().optional(),
    role: z.enum(['admin', 'user', 'superadmin']),
  }),
  handler: async ({ id, name, email, phone, address, role }) => {
    await db
      .update(User)
      .set({ name, email, phone: phone ?? null, address: address ?? null, role })
      .where(eq(User.id, id));
    return { success: true };
  },
});
