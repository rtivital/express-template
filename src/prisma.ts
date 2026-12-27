import type { Scalars } from '@prisma/orm-postgres/components/runtime';
import postgres, { type PostgresQueryMembers } from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import { env } from '@/env';
import type { Contract, Models } from '@/generated/prisma/contract.d';
import contractJson from '@/generated/prisma/contract.json' with { type: 'json' };
import { logger } from '@/logger';

const contract = contractFromJson<Contract>(contractJson);
export const prisma = postgres({ contract, url: env.DATABASE_URL });
export type PrismaClient = PostgresQueryMembers<Contract>;
export type User = Scalars<Models.public_User>;

export async function pingPrisma() {
  await prisma.query(prisma.raw.sql`SELECT 1 AS ok`.returnsRow({ ok: 'pg/int4@1' }).build());
}

export async function connectPrisma() {
  try {
    await pingPrisma();
    const sanitizedUrl = env.DATABASE_URL.replace(/:\/\/([^:]+):([^@]+)@/, '://***:***@');
    logger.info(`Database connected: ${sanitizedUrl}`);
  } catch (error) {
    logger.fatal(error, 'Prisma connection error');
    throw error;
  }
}
