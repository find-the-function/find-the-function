import { loggedInProtectedPage } from '@/lib/page-protection';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import EventCard from '@/components/EventCard';

const UserHomePage = async ({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>; // Next 14: { q?: string } and no await
}) => {
  const session = await auth();
  loggedInProtectedPage(
    session as {
      user: { email: string; id: string; name: string };
    } | null,
  );

  const { q } = await searchParams;
  const query = q?.trim();

  const events = await prisma.eventPost.findMany({
    where: query
      ? { title: { contains: query, mode: 'insensitive' } }
      : undefined,
    orderBy: { startDateTime: 'asc' },
  });

  return (
    <main>
      <EventCard events={events} />
      {query && events.length === 0 && (
        <p className="text-center mt-3">No events found for &quot;{query}&quot;.</p>
      )}
    </main>
  );
};

export default UserHomePage;
