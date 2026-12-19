import { loggedInProtectedPage } from '@/lib/page-protection';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import EventCard from '@/components/EventCard';
import { Interest } from '@prisma/client';
import FilterPanel from '@/components/FilterPanel';

const UserHomePage = async ({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; categories?:string; from?:string; to?:string; times?:string; }>;
}) => {
  const session = await auth();

  loggedInProtectedPage(
    session as {
      user: { email: string; id: string; name: string };
    } | null,
  );

  if (!session?.user?.id) {
    throw new Error('Session is missing user ID');
  }

  const TZ = 'Pacific/Honolulu';
  const TZ_OFFSET = '-10:00';
  
  const TIME_SLOTS = {
    night: [0, 5],
    morning: [5, 12],
    afternoon: [12, 17],
    evening: [17, 24],
  } as const;

  type TimeSlot = keyof typeof TIME_SLOTS;

  const isTimeSlot = (t: string): t is TimeSlot => t in TIME_SLOTS;

  const hourOf = (date: Date) => 
    Number(
      new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        hour12: false,
        timeZone: TZ,
      }).format(date),
    ) % 24;
  
  const ALL_INTERESTS = Object.values(Interest);
  const isInterest = (c:string): c is Interest => (ALL_INTERESTS as string[]).includes(c);

  const { q, categories, from, to, times } = await searchParams;
  const query = q?.trim();
  const now = new Date();
  const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000);

  
  // Get the current user's interests.
  const user = await prisma.user.findUnique({
    where: { id: Number(session.user.id) },
    select: { interests: true },
  });

  const userInterests = user?.interests ?? [];

  let activeCategories: Interest[] = [];
  if (categories === undefined) {
    activeCategories = userInterests;
  } else if (categories === 'all') {
    activeCategories = [];
  } else {
    activeCategories = categories.split(',').filter(isInterest);
  }

  const fromDate = from? new Date(`${from}T00:00:00${TZ_OFFSET}`) : null;
  const toDate = to? new Date(`${to}T23:59:59${TZ_OFFSET}`) : null;
  const validFrom = fromDate && !isNaN(fromDate.getTime()) ? fromDate : null;
  const validTo = toDate && !isNaN(toDate.getTime()) && (!validFrom ||toDate >= validFrom) ? toDate : null;

  const activeTimes = (times?.split(',') ?? []).filter(isTimeSlot);

  const dbEvents = await prisma.eventPost.findMany({
    where: {
      AND: [
        {
          OR: [
            { endDateTime: { gt: now } },
            { endDateTime: null, startDateTime: { gte: oneHourAgo } },
          ],
        },
        query
          ? { title: { contains: query, mode: 'insensitive' as const } }
          : {},
        activeCategories.length
          ? { categories: { hasSome: activeCategories } }
          : {},
        validFrom || validTo
          ? {
             startDateTime: {
              ...(validFrom && { gte: validFrom }),
              ...(validTo && { lte: validTo }),
            },
          }
          : {},
        ],
      },
    orderBy: { startDateTime: 'asc' },
  });

  const events = activeTimes.length
    ? dbEvents.filter((event) => {
        const h = hourOf(event.startDateTime);
        return activeTimes.some((t) => {
          const [start, end] = TIME_SLOTS[t];
          return h >= start && h < end;
        });
      })
    : dbEvents;

  return (
    <main className="home-main">
      <EventCard events={events} />
      {query && events.length === 0 && (
        <p className="text-center mt-3">
          No events found for &quot;{query}&quot;.
        </p>
      )}
      <div className="filter-container">
        <FilterPanel
          allCategories={ALL_INTERESTS}
          userInterests={userInterests}
          activeCategories={activeCategories}
          activeTimes={activeTimes}
          activeFrom={from ?? ''}
          activeTo={to ?? ''}
        />
      </div>
    </main>
  );
};

export default UserHomePage;