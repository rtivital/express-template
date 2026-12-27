import { prisma } from '@/prisma';

const users = [
  { email: 'alice@example.com', name: 'Seeded Alice' },
  { email: 'bob@example.com', name: 'Seeded Bob' },
  { email: 'carol@example.com', name: 'Seeded Carol' },
];

try {
  await prisma.orm.public.User.createAndCount(users, { onConflict: 'skip' });
} finally {
  await prisma.close();
}
