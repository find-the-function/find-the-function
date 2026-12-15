import { test, expect } from './auth-utils';

test('can access event on home page', async ({ getUserPage }) => {
  // Call the getUserPage fixture with user's sign-in info to get authenticated session for user
  const customUserPage = await getUserPage('john@foo.com', 'changeme');

  // Navigate to the home page and wait for post-login indicator
  await customUserPage.goto('http://localhost:3000/home');
  await expect(customUserPage.getByText('Demo Concert', { exact: true })).toBeVisible({ timeout: 3000 });
  // todo: handle interests filter when implemented
});
