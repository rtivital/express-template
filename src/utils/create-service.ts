import z from 'zod';
import { prisma, type PrismaClient } from '@/prisma';

export function createService<ReturnValue, Schema extends z.ZodObject<any>>(
  inputSchema: Schema,
  handler: (input: z.infer<Schema>, client: PrismaClient) => Promise<ReturnValue>
) {
  return async (input: z.infer<Schema>, client: PrismaClient = prisma): Promise<ReturnValue> => {
    const sanitizedInput = inputSchema.parse(input);
    return handler(sanitizedInput, client);
  };
}
