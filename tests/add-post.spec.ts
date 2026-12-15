import { test, expect } from './auth-utils';
import { Page } from '@playwright/test';
test.describe('Add Post form', () => {
  let page: Page;
  test.beforeAll(async ({ getUserPage }) => {
    page = await getUserPage('john@foo.com', 'changeme');
  })
  test.beforeEach(async () => {
    // test visibility in Navbar
    await page.getByRole('link', { name: 'New Post' }).click({ timeout: 3000 });
    await expect(page).toHaveURL('http://localhost:3000/add');
    await expect(page.getByRole('heading', { name: 'Post a New Event' })).toBeVisible({ timeout: 10000 });
  })
  test('uses the authenticated email for a new event post', async () => {
    // ensure hidden authorEmail field is populated with signed-in user's email
    // todo: refactor to determine author on the server so that clients can't modify
    await expect(page.locator('input[name="authorEmail"]')).toHaveValue('john@foo.com');
  });
});
