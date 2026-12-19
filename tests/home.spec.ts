import { test, expect } from './auth-utils';
import { Page } from '@playwright/test';
test.describe('Test home page', async () => {
  let customUserPage: Page
  test.beforeAll(async ({ getUserPage }) => {
    // Call the getUserPage fixture with user's sign-in info to get authenticated session for user
    customUserPage = await getUserPage('john@foo.com', 'changeme');
    // Navigate to the home page and wait for post-login indicator
    await customUserPage.goto('http://localhost:3000/home');
  });
  test('can access event on home page', async () => {
    await expect(customUserPage.getByText('Demo Concert', { exact: true })).toBeVisible({ timeout: 3000 });
  });
  test('can update filter on home page', async () => {
    await customUserPage.getByRole('button', { name: 'Filter' }).click();
    await customUserPage.getByRole('button', { name: 'Computers' }).click();
    await customUserPage.getByRole('button', { name: 'Apply' }).click();
    await expect(customUserPage.getByText('Computer Event', { exact: true })).toBeVisible({ timeout: 3000 });
  })
})
