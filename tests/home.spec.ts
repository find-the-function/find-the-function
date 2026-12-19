import { test, expect } from './auth-utils';
import { Page } from '@playwright/test';
test.describe('Test home page', async () => {
  let customUserPage: Page
  test.beforeAll(async ({ getUserPage }) => {
    // Call the getUserPage fixture with user's sign-in info to get authenticated session for user
    customUserPage = await getUserPage('john@foo.com', 'changeme');
  });
  test('can access event on home page', async () => {
    // Navigate to the home page and wait for post-login indicator
    await customUserPage.goto('http://localhost:3000/home');
    await expect(customUserPage.getByText('Demo Concert', { exact: true })).toBeVisible({ timeout: 3000 });
    // todo: handle interests filter when implemented
  });
})
