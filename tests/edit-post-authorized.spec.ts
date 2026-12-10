import { expect, test } from './auth-utils';
import getAdminEventId from './getAdminEventId';

test('Test availability of edit page when authorized', async ({ getUserPage }) => {
  test.slow();
  const page = await getUserPage('admin@foo.com', 'changeme');

  await page.goto(`http://localhost:3000/edit/${await getAdminEventId()}`);

  await expect(page.getByRole('heading', { name: 'Edit Event' })).toBeVisible({ timeout: 10000 });
  await expect(page.locator('input[name="title"]')).toHaveValue('Demo Concert');
});
