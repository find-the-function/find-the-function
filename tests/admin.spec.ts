import { expect, test } from './auth-utils';

test('test admin page', async ({ getUserPage }) => {
  // Call the getUserPage fixture with admin sign-in info to get authenticated session for admin
  const adminPage = await getUserPage('admin@foo.com', 'changeme');

  await adminPage.goto('http://localhost:3000/admin');

  await expect(
    adminPage.getByRole('heading', { name: 'Manage events' })
  ).toBeVisible({ timeout: 5000 });
  await expect(
    adminPage.getByRole('heading', { name: 'Manage Users' })
  ).toBeVisible({ timeout: 5000 });

});
