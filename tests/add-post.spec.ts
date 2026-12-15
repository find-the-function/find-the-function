import { test, expect } from './auth-utils';
import { Page } from '@playwright/test';
test.describe('Add Post form', () => {
  let page: Page;
  test.beforeAll(async ({ getUserPage }) => {
    page = await getUserPage('john@foo.com', 'changeme');
  })
  test.beforeEach(async () => {
    // test visibility in Navbar
    await page.getByRole('link', { name: 'New Post' }).click({ timeout: 3000 });
    await expect(page).toHaveURL('http://localhost:3000/add');
    await expect(page.getByRole('heading', { name: 'Post a New Event' })).toBeVisible({ timeout: 10000 });
  })
  test('fill out and submit form', async () => {
    await page.locator('input[name="title"]').click();
    await page.locator('input[name="title"]').fill('Test Event');
    await page.locator('textarea[name="description"]').click();
    await page.locator('textarea[name="description"]').fill('Test Description');
    await page.locator('input[name="startDateTime"]').press('Tab');
    await page.locator('input[name="startDateTime"]').fill('2091-08-30T17:30');
    await page.locator('input[name="endDateTime"]').fill('2091-08-30T20:30');
    await page.locator('input[name="location"]').click();
    await page.locator('input[name="location"]').fill('Campus Center Ballroom');
    await page.getByRole('listbox').selectOption(['Music', 'Parties']);
    await page.getByRole('button', { name: 'Submit' }).click();
    // Check to see that user is redirected to the home page and that their event is visible
    await expect(page).toHaveURL('http://localhost:3000/home', { timeout: 7000 });
    await expect(page.getByText('Test Event').nth(1)).toBeVisible();
  })
  test('uses the authenticated email for a new event post', async () => {
    // ensure hidden authorEmail field is populated with signed-in user's email
    // todo: refactor to determine author on the server so that clients can't modify
    await expect(page.locator('input[name="authorEmail"]')).toHaveValue('john@foo.com');
  });
});
