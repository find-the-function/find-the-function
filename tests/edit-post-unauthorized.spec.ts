import { test, expect } from './auth-utils';
import getAdminEventId from './getAdminEventId';


test('Ensure users cannot edit other\'s events', async ({ getUserPage }) => {
  test.slow();
  const page = await getUserPage('john@foo.com', 'changeme');

  await page.goto(`http://localhost:3000/edit/${await getAdminEventId()}`);

  await expect(page.getByRole('heading', { name: 'Not Authorized' })).toBeVisible({ timeout: 10000 });
});
