import { prisma, type PrismaClient, type User } from '@/prisma';

export class Testdata {
  #tx: PrismaClient;
  users: User[];

  static randomEmail() {
    return `${Math.random()}@testdata.com`;
  }

  constructor(tx: PrismaClient = prisma) {
    this.users = [];
    this.#tx = tx;
  }

  async createUser(tx: PrismaClient = this.#tx): Promise<User> {
    const user = await tx.orm.public.User.create({
      email: Testdata.randomEmail(),
      name: 'Testdata user',
    });

    this.users.push(user);

    return user;
  }

  async createUsers(count: number, tx: PrismaClient = this.#tx) {
    const users = await tx.orm.public.User.createAll(
      Array.from({ length: count }, () => ({
        email: Testdata.randomEmail(),
        name: 'Testdata user',
      }))
    );
    this.users.push(...users);
  }

  async teardown(tx: PrismaClient = this.#tx) {
    const ids = this.users.map((user) => user.id);
    if (ids.length) {
      await tx.orm.public.User.where((user) => user.id.in(ids)).deleteAndCount();
      this.users = [];
    }
  }
}
