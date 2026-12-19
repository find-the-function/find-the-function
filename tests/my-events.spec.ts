import { test, expect } from './auth-utils';

test('can access event on home page', async ({ getUserPage }) => {
  // Call the getUserPage fixture with user's sign-in info to get authenticated session for user
  const customUserPage = await getUserPage('admin@foo.com', 'changeme');

  // Navigate to 'my events' page and wait for post-login indicator
  await customUserPage.goto('http://localhost:3000/list/');
  await expect(customUserPage.getByRole('heading', { name: 'My Events' })).toBeVisible({ timeout: 3000 });
  await expect(customUserPage.getByRole('cell', { name: 'Demo Concert', exact: true })).toBeVisible({ timeout: 5000 });
});
