import { expect, test } from './auth-utils';
import { prisma } from '@/lib/prisma';

const BASE_URL = process.env.PLAYWRIGHT_TEST_BASE_URL || 'http://localhost:3000';

test('updates an event title on the edit page', async ({ getUserPage }) => {
  test.slow();
  const page = await getUserPage('admin@foo.com', 'changeme');
  let eventId: string | undefined;

  try {
    const admin = await prisma.user.findUnique({
      where: { email: 'admin@foo.com' },
      select: { id: true },
    });

    if (!admin) {
      test.abort('Could not find admin user.')
      throw new Error('Could not find admin user.');
    }

    const event = await prisma.eventPost.create({
      data: {
        title: 'Test Event Before Update',
        description: 'Event used to test editing its title.',
        startDateTime: new Date('2099-08-30T17:30:00.000Z'),
        endDateTime: new Date('2099-08-30T20:30:00.000Z'),
        location: 'Campus Center Ballroom',
        imageUrl: null,
        categories: [],
        authorId: admin.id,
      },
    });
    eventId = event.id;

    await page.goto(`${BASE_URL}/edit/${eventId}`);
    await expect(page.getByRole('heading', { name: 'Edit Event' })).toBeVisible();

    await page.locator('input[name="title"]').fill('Updated Test Event');
    await page.getByRole('button', { name: 'Submit' }).click();

    await expect(page).toHaveURL(/\/list\/?$/, { timeout: 10_000 });
    await expect(page.getByRole('heading', { name: 'My Events' })).toBeVisible();

    const updatedEvent = await prisma.eventPost.findUnique({
      where: { id: eventId },
      select: { title: true },
    });
    expect(updatedEvent?.title).toBe('Updated Test Event');
  } finally {
    if (eventId) {
      await prisma.eventPost.delete({ where: { id: eventId } });
    }
  }
});
