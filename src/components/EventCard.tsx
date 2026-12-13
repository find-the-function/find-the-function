'use client';

import React from 'react';
import { Card, Image, Badge } from 'react-bootstrap';
import styles from './EventCard.module.css';
import { useSearchParams } from 'next/navigation';

export interface EventItem {
  id: string;
  title: string;
  description: string;
  startDateTime: Date;
  endDateTime?: Date | null;
  location: string;
  imageUrl?: string | null;
  categories?: string[];
}

interface EventCardProps {
  events: EventItem[];
}

export default function EventCard({ events }: EventCardProps) {
  const searchParams = useSearchParams();

  if (!events || events.length === 0 && searchParams.get('q') === null) {
    return <p className="text-center py-4">No events added yet.</p>;
  }

  return (
    <div className="d-flex flex-column align-items-center gap-5 py-4">
      {events.map((event) => (
        <Card key={event.id} className={`w-100 shadow-sm border-0 ${styles.card}`}>
          <div className="d-flex h-100">
            <Image
              src={event.imageUrl || '/party.jpg'}
              alt={event.title}
              className={styles.image}
            />
          </div>
          <Card.Body>
            <Card.Title className={styles.title}>{event.title}</Card.Title>
            <Card.Subtitle className={`mb-2 ${styles.subtitle}`}>
              {event.location} •{' '}
              {new Date(event.startDateTime).toLocaleString([], {
                dateStyle: 'medium',
                timeStyle: 'short',
              })}
              {event.endDateTime && (
                <>
                 {' - '}
                 {new Date(event.endDateTime).toLocaleString([], {
                   dateStyle: 'medium',
                   timeStyle: 'short',
                 })}
                </>
              )}
            </Card.Subtitle>
            <Card.Text>{event.description}</Card.Text>
            {event.categories && event.categories.length > 0 && (
              <div className="d-flex gap-2 flex-wrap">
                {event.categories.map((cat) => (
                  <Badge key={cat} bg="secondary">
                    {cat}
                  </Badge>
                ))}
              </div>
            )}
          </Card.Body>
        </Card>
      ))}
    </div>
  );
}
