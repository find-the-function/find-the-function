import { prisma } from '@/lib/prisma';
import { test, expect } from './auth-utils';


test('Ensure users cannot edit other\'s events', async ({ getUserPage }) => {
  const page = await getUserPage('john@foo.com', 'changeme');
  const adminId = await prisma.user.findUnique({
    select: {
      id: true,
    },
    where: {
      email: 'admin@foo.com',
    }
  })
  if (!adminId || !adminId.id) {
    test.abort('Could not find admin user.');
    return; // Indicate to TypeScript that execution doesn't continue
  }
  const adminEvent = await prisma.eventPost.findFirst({
    select: {
      id: true,
    },
    where: {
      authorId: adminId.id,
    }
  });
  if (!adminEvent || !adminEvent.id) {
    test.abort('Could not find admin event.');
    return; // Indicate to TypeScript that execution doesn't continue
  }
  await page.goto(`http://localhost:3000/edit/${adminEvent.id}`)

  await expect(page.getByRole('heading', { name: 'Not Authorized' })).toBeVisible({ timeout: 10000 });
});
