import { loggedInProtectedPage } from '@/lib/page-protection';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma'; // Adjust path if your DB client is elsewhere
import EventCard from '@/components/EventCard';

const UserHomePage = async () => {
  // Protect the page, only logged-in users can access it.
  const session = await auth();
  loggedInProtectedPage(
    session as {
      user: { email: string; id: string; name: string };
    } | null,
  );

  // Fetch events from your database
  const events = await prisma.eventPost.findMany({
    orderBy: { id: 'desc' }, // Shows newest events first
  });

  return (
    <main>
      <EventCard events={events} />
    </main>
  );
};

export default UserHomePage;