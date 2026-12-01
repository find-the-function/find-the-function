'use server';

import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createEvent(formData: FormData) {
  const session = await auth();
  if (!session?.user?.email) {
    throw new Error('You must be signed in to create an event.');
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!user) {
    throw new Error('User account not found in database.');
  }

  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  const location = formData.get('location') as string;
  const startDateTime = new Date(formData.get('startDateTime') as string);
  const endRaw = formData.get('endDateTime') as string;
  const imageUrl = (formData.get('imageUrl') as string) || null;

  await prisma.eventPost.create({
    data: {
      title,
      description,
      location,
      startDateTime,
      endDateTime: endRaw ? new Date(endRaw) : null,
      imageUrl,
      categories: [],
      authorId: user.id,
    },
  });

  // 1. Refresh the cached data on /home
  revalidatePath('/home');

  // 2. Redirect the user back to /home after successfully creating the event
  redirect('/home');
}