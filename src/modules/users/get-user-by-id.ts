import z from 'zod';
import type { User } from '@/prisma';
import { createService } from '@/utils/create-service';

const GetUserByIdSchema = z.object({
  id: z.int(),
});

export const getUserById = createService(
  GetUserByIdSchema,
  async (input, prisma): Promise<User | null> => {
    return prisma.orm.public.User.first({ id: input.id });
  }
);
