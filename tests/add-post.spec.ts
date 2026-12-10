import { test, expect } from './auth-utils';

test('uses the authenticated email for a new event post', async ({ getUserPage }) => {
  const page = await getUserPage('john@foo.com', 'changeme');

  // test visibility in Navbar
  await page.getByRole('link', { name: 'New Post' }).click({ timeout: 3000 });

  await expect(page.getByRole('heading', { name: 'Post a New Event' })).toBeVisible({ timeout: 10000 });
  await expect(page.locator('input[name="authorEmail"]')).toHaveValue('john@foo.com');
});
