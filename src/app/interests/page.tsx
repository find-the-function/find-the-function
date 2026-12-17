
import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { Interest } from '@prisma/client';
import Interests from '@/components/Interests';

async function updateInterests(interests: Interest[]) {
  'use server';

  const session = await auth();

  if (!session?.user?.id) {
    throw new Error('Not logged in');
  }

  await prisma.user.update({
    where: { id: Number(session.user.id) },
    data: { interests },
  });

  redirect('/home');
}

const InterestsPage = async () => {
  const session = await auth();

  if (!session?.user?.id) {
    redirect('/auth/signin');
  }

  const user = await prisma.user.findUnique({
    where: { id: Number(session.user.id) },
    select: { interests: true },
  });

  return (
    <main className="interests-main">
      <Interests
        updateInterests={updateInterests}
        initialInterests={user?.interests ?? []}
      />
    </main>
  );
};

export default InterestsPage;
