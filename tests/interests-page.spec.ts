import { test, expect } from './auth-utils';
import { prisma } from '@/lib/prisma';
import { Page } from '@playwright/test';
import { hash } from 'bcrypt';
import { Interest } from '@prisma/client';
test.describe('Test interests page', () => {
  let page: Page;
  const interestTestUser = { email: 'interest_test@foo.com', password: 'password'}
  test.beforeAll(async ({ getUserPage }) => {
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
  test.beforeEach(async () => {
    await page.goto('http://localhost:3000/interests');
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
    const interests = (await prisma.user.findUnique({
      where: { email: interestTestUser.email },
      select: { interests: true },
    }))?.interests
    if (!interests) {
      test.abort('Could not fetch interests');
      return;
    }
    expect(interests).toEqual(expect.arrayContaining([Interest.Food, Interest.Music]));
  })
});
