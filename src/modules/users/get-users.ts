import type { User } from '@/prisma';
import { redisClient } from '@/redis';
import { createService } from '@/utils/create-service';
import { paginate, PaginatedResult } from '@/utils/paginate';
import { PaginationParamsSchema } from '@/validation';

export const getUsers = createService(
  PaginationParamsSchema,
  async (input, prisma): Promise<PaginatedResult<User>> => {
    const cacheKey = `users:${JSON.stringify(input)}`;
    const cached = await redisClient.get(cacheKey);

    if (cached) {
      return JSON.parse(cached) as PaginatedResult<User>;
    }

    const result = await paginate(input, async (offset, limit) => {
      const users = prisma.orm.public.User;
      const { total } = await users.aggregate((agg) => ({ total: agg.count() }));
      const data = await users
        .orderBy((user) => user.id.asc())
        .offset(offset)
        .limit(limit)
        .all();
      return { data, total };
    });

    await redisClient.set(cacheKey, JSON.stringify(result), { EX: 300 });

    return result;
  }
);
