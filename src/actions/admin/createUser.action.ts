import { defineAction } from 'astro:actions';
import { z } from 'zod';
import { db, User } from 'astro:db';
import { v4 as UUID } from 'uuid';
import bcrypt from 'bcryptjs';

export const createUser = defineAction({
  input: z.object({
    name: z.string().min(1),
    email: z.string().email(),
    password: z.string().min(6),
    phone: z.string().optional(),
    address: z.string().optional(),
    role: z.enum(['admin', 'user', 'superadmin']),
  }),
  handler: async ({ name, email, password, phone, address, role }) => {
    const hashedPassword = bcrypt.hashSync(password);
    await db.insert(User).values({
      id: UUID(),
      name,
      email,
      password: hashedPassword,
      phone: phone ?? null,
      address: address ?? null,
      role,
    });
    return { success: true };
  },
});