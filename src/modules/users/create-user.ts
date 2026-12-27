import status from 'http-status';
import { HttpError } from '@/errors';
import type { User } from '@/prisma';
import { createService } from '@/utils/create-service';
import { getUserByEmail } from './get-user-by-email';
import { BaseUserSchema } from './users-schema';

export const createUser = createService(BaseUserSchema, async (input, prisma): Promise<User> => {
  const existingUser = await getUserByEmail({ email: input.email }, prisma);

  if (existingUser) {
    throw new HttpError(status.CONFLICT, 'User with this email already exists');
  }

  return prisma.orm.public.User.create(input);
});
