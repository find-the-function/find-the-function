import { test, expect } from './auth-utils';

test('Test access to interests page', async ({ getUserPage }) => {
  const page = await getUserPage('john@foo.com', 'changeme');

  await page.goto('http://localhost:3000/interests');
  await expect(page.getByRole('heading', { name: 'Interests' })).toBeVisible({ timeout: 5000 });
});
