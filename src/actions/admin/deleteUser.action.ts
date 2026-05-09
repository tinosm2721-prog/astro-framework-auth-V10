import { defineAction } from 'astro:actions';
import { z } from 'zod';
import { db, User } from 'astro:db';
import { eq } from 'astro:db';

export const deleteUser = defineAction({
  input: z.object({
    id: z.string(),
  }),
  handler: async ({ id }) => {
    await db.delete(User).where(eq(User.id, id));
    return { success: true };
  },
});
