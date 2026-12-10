import { test, expect } from '@playwright/test';

test('Landing page', async ({ page }) => {
  await page.goto('http://localhost:3000/');
  // Ensure the brand element redirects to landing page if signed out
  await page.getByRole('link', { name: 'Find the Function' }).click();
  await expect(page).toHaveURL('http://localhost:3000/');
  // Test visibility of landing page elements
  await expect(page.getByText('Welcome!')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Sign Up' })).toBeVisible();
});
