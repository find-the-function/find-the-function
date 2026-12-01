import { Col, Container, Row, Table } from 'react-bootstrap';
import { prisma } from '@/lib/prisma';
// import StuffItem from '@/components/StuffItem';
import { loggedInProtectedPage } from '@/lib/page-protection';
import { auth } from '@/lib/auth';

import DeletePostButton from '@/components/DeletePostButton';
import Link from 'next/dist/client/link';

/** Render a list of stuff for the logged-in user. */
const ListPage = async () => {
  // Protect the page, only logged-in users can access it.
  const session = await auth();
  loggedInProtectedPage(
    session as {
      user: { email: string; id: string; name: string };
    } | null,
  );
  const ownerEmail = session?.user?.email ||   '';

  const events = await prisma.eventPost.findMany({
    where: {
      author: {
        email: ownerEmail,
      },
    },
    orderBy: { 
      startDateTime: 'asc'
    },
  });
  // console.log(events);
  return (
    <main>
      <Container id="list" fluid className="py-3">
        <Row>
          <Col>
            <h1>My Events</h1>
            <Table striped bordered hover responsive>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Description</th>
                  <th>Location</th>
                  <th>Start Date &amp; Time</th>
                  <th>End Date &amp; Time (optional)</th>
                  <th>Location</th>
                  <th>Image URL (optional)</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="text-center">
                      You haven&apos;t added any events yet.
                    </td>
                  </tr>
                ) : (
                  events.map((event) => (
                    <tr key={event.id}>
                      <td>{event.title}</td>
                      <td>{event.description}</td>
                      <td>{event.location}</td>
                      <td>
                        {new Date(event.startDateTime).toLocaleString([], {
                          dateStyle: 'medium',
                          timeStyle: 'short',
                        })}
                      </td>
                      <td>
                        {event.endDateTime ? (
                          new Date(event.endDateTime).toLocaleString([], {
                            dateStyle: 'medium',
                            timeStyle: 'short',
                          })
                        ) : (
                          <span>Not specified</span>
                        )}
                      </td>
                      <td>{event.location}</td>
                      <td
                        style={{ maxWidth: '200px' }}
                        className="text-truncate"
                        title={event.imageUrl || 'Not specified'}
                      >
                        {event.imageUrl || 'Not specified'}
                      </td>
                      <td className="d-flex gap-2">
                        <Link href={`/edit/${event.id}`} className="btn btn-primary btn-sm">
                          Edit
                        </Link>
                        <DeletePostButton id={event.id} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </Table>
          </Col>
        </Row>
      </Container>
    </main>
  );
};

export default ListPage;
