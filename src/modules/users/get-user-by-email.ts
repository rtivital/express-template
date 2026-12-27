import z from 'zod';
import type { User } from '@/prisma';
import { createService } from '@/utils/create-service';

export const GetUserByEmailSchema = z.object({
  email: z.email(),
});

export const getUserByEmail = createService(
  GetUserByEmailSchema,
  async (input, prisma): Promise<User | null> => {
    return prisma.orm.public.User.first({ email: input.email });
  }
);
