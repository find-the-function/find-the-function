import { test, expect } from './auth-utils';
import { prisma } from '@/lib/prisma';
import { Page } from '@playwright/test';
import { hash } from 'bcrypt';
test.describe('Test interests page', () => {
  let page: Page;
  test.beforeAll(async ({ getUserPage }) => {
    const interestTestUser = { email: 'interest_test@foo.com', password: 'password'}
    const password = await hash(interestTestUser.password, 10);
    await prisma.user.upsert({
      where: { email: interestTestUser.email },
      update: { interests: [] },
      create: {
        email: interestTestUser.email,
        password,
        interests: [],
      }
    });
    page = await getUserPage(interestTestUser.email, interestTestUser.password);
  })
  test('Test access to interests page', async () => {

    await page.goto('http://localhost:3000/interests');
    await expect(page.getByRole('heading', { name: 'Interests' })).toBeVisible({ timeout: 5000 });
  });
});
