import { test, expect } from './auth-utils';
import { prisma } from '@/lib/prisma';
import { Page } from '@playwright/test';
import { hash } from 'bcrypt';
import { Interest } from '@prisma/client';
test.describe('Test interests page', () => {
  let page: Page;
  const password = 'password';
  let interestTestUserEmail: string;

  test.beforeEach(async ({ getUserPage }, testInfo) => {
    const userSuffix = `${testInfo.project.name}-${testInfo.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
    interestTestUserEmail = `interest_test_${userSuffix}@foo.com`;
    const hashedPassword = await hash(password, 10);
    await prisma.user.upsert({
      where: { email: interestTestUserEmail },
      update: { interests: [] },
      create: {
        email: interestTestUserEmail,
        password: hashedPassword,
        interests: [],
      }
    });
    page = await getUserPage(interestTestUserEmail, password);
    await page.goto('http://localhost:3000/interests');
    await expect(page.getByRole('heading', { name: 'Interests' })).toBeVisible();
  })
  test('Test access to interests page', async () => {
    await expect(page.getByRole('heading', { name: 'Interests' })).toBeVisible({ timeout: 5000 });
  });
  test('Test updating and saving interests', async () => {
    await page.getByRole('button', { name: '🍜 Food Restaurants, eating,' }).click();
    await page.getByRole('button', { name: '🎵 Music Concerts, open mics' }).click();
    await expect(page.getByRole('button', { name: 'Food ✕' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Music ✕' })).toBeVisible();
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page).toHaveURL(/\/home$/);
    const interests = (await prisma.user.findUnique({
      where: { email: interestTestUserEmail },
      select: { interests: true },
    }))?.interests
    if (!interests) {
      test.abort('Could not fetch interests');
      return;
    }
    expect(interests).toEqual(expect.arrayContaining([Interest.Food, Interest.Music]));
  })
});
