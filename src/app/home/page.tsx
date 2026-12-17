import { loggedInProtectedPage } from '@/lib/page-protection';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import EventCard from '@/components/EventCard';
import { Button } from 'react-bootstrap';
import { Funnel } from 'react-bootstrap-icons';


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
  const now = new Date();
  const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000);

  const events = await prisma.eventPost.findMany({
    where: {
      AND: [
        {
          OR: [
            { endDateTime: { gt: now } },
            { endDateTime: null, startDateTime: { gte: oneHourAgo } },
          ],
        },
        query ? { title: { contains: query, mode: 'insensitive' as const } } : {},
      ],
    },
    orderBy: { startDateTime: 'asc' },
  });

  return (
    <main className="home-main">
      <EventCard events={events} />
      {query && events.length === 0 && (
        <p className="text-center mt-3">No events found for &quot;{query}&quot;.</p>
      )}
      <div className="filter-container">
        <Button className="filter-button" href="/filter">
          <Funnel />
          <span>Filter</span>
        </Button>
      </div>
    </main>
  );
};

export default UserHomePage;
