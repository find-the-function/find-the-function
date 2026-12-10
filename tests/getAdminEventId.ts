import { prisma } from '@/lib/prisma';
import { test } from './auth-utils';

export default async function getAdminEventId() {
  const adminId = await prisma.user.findUnique({
    select: {
      id: true,
    },
    where: {
      email: 'admin@foo.com',
    }
  })
  if (!adminId || !adminId.id) {
    test.abort('Could not find admin user.');
  }
  const adminEvent = await prisma.eventPost.findFirst({
    select: {
      id: true,
    },
    where: {
      authorId: adminId!.id,
    }
  });
  if (!adminEvent || !adminEvent.id) {
    test.abort('Could not find admin event.');
  }
  return adminEvent!.id;
}
