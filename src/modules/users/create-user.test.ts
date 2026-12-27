import { prisma } from '@/prisma';
import { expectValidationError, Testdata } from '@/tests';
import { createUser } from './create-user';

describe('create-user', () => {
  const testdata = new Testdata();

  it('creates a new user with valid input', async () => {
    await prisma.transaction(async (tx) => {
      const email = Testdata.randomEmail();
      const name = 'Test User';

      const createdUser = await createUser({ email, name }, tx);
      expect(createdUser).toStrictEqual({ id: expect.any(Number), email, name });

      const user = await tx.orm.public.User.first({ email });
      expect(user).toStrictEqual({ id: expect.any(Number), email, name });

      await tx.orm.public.User.where({ id: createdUser.id }).deleteFirst();
    });
  });

  it('throws an error when user with the same email already exists', async () => {
    await prisma.transaction(async (tx) => {
      const existingUser = await testdata.createUser(tx);

      await expect(
        createUser({ email: existingUser.email, name: 'Another User' }, tx)
      ).rejects.toThrow('User with this email already exists');
      await testdata.teardown(tx);
    });
  });

  it('throws a validation error for invalid payload', async () => {
    await prisma.transaction(async (tx) => {
      try {
        await createUser({ email: 'invalid-email', name: 'A' } as any, tx);
        expect.fail('Expected createUser to throw');
      } catch (error) {
        expectValidationError(error, 'email', 'Invalid email address');
        expectValidationError(error, 'name', 'Must be at least 2 characters');
      } finally {
        await testdata.teardown(tx);
      }
    });
  });
});
