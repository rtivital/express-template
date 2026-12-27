import status from 'http-status';
import { HttpError } from '@/errors';
import type { User } from '@/prisma';
import { createService } from '@/utils/create-service';
import { IntIdSchema } from '@/validation';
import { BaseUserSchema } from './users-schema';

const UpdateUserSchema = BaseUserSchema.extend({
  id: IntIdSchema,
});

export const updateUser = createService(UpdateUserSchema, async (input, prisma): Promise<User> => {
  const { id, ...data } = input;
  const user = await prisma.orm.public.User.where({ id }).updateFirst(data);

  if (!user) {
    throw new HttpError(status.NOT_FOUND, 'User not found');
  }

  return user;
});
