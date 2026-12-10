import { notFound, redirect } from 'next/navigation';
import { Role } from '@prisma/client';
import { loggedInProtectedPage } from '@/lib/page-protection';
import { prisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import EditPostForm from '@/components/EditPostForm';
import NotAuthorized from '@/app/not-authorized/page';

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const session = await auth();
  loggedInProtectedPage(
    session as {
      user: { email: string; id: string; name: string };
    } | null,
  );
  if (!session?.user.email) {
    redirect('/auth/signin');
  }
  const [event, currentUser] = await Promise.all([
    prisma.eventPost.findUnique({
      where: { id },
      include: { author: true },
    }),
    prisma.user.findUnique({
      where: { email: session.user.email },
    }),
  ]);

  if (!event) {
    return notFound();
  }

  const isOwner = event.author.email === currentUser?.email;
  const isAdmin = currentUser?.role === Role.ADMIN;

  if (!isOwner && !isAdmin) {
    // fine to reveal whether ID is valid because events are public
    return <NotAuthorized message='You don&apos;t have permission  to edit this event.' />
  }

  return (
    <main>
      <EditPostForm post={event} />
    </main>
  );
}