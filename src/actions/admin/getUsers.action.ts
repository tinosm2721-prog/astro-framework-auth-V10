import { defineAction } from 'astro:actions';
import { db, User, Role } from 'astro:db';

export const getUsers = defineAction({
  handler: async () => {
    const users = await db
      .select({
        id: User.id,
        name: User.name,
        email: User.email,
        phone: User.phone,
        address: User.address,
        createdAt: User.createdAt,
        role: User.role,
      })
      .from(User);
    return { users };
  },
});
