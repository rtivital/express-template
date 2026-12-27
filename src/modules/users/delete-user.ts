import status from 'http-status';
import { HttpError } from '@/errors';
import type { User } from '@/prisma';
import { createService } from '@/utils/create-service';
import { IdObjectSchema } from '@/validation';

export const deleteUser = createService(IdObjectSchema, async (input, prisma): Promise<User> => {
  const user = await prisma.orm.public.User.where({ id: input.id }).deleteFirst();

  if (!user) {
    throw new HttpError(status.NOT_FOUND, 'User not found');
  }

  return user;
});
