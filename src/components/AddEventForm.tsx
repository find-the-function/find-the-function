'use client';

import React, { useRef } from 'react';
import { Form, Button, Card, Row, Col } from 'react-bootstrap';
import { createEvent } from '@/lib/actions';

export default function AddEventForm() {
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(formData: FormData) {
    await createEvent(formData);
    formRef.current?.reset();
  }

  return (
    <Card className="p-4 shadow-sm border-0 mb-4">
      <h4 className="mb-3">Add an Event</h4>
      <Form ref={formRef} action={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Title</Form.Label>
          <Form.Control name="title" type="text" required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Location</Form.Label>
          <Form.Control name="location" type="text" required />
        </Form.Group>

        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Start Date & Time</Form.Label>
              <Form.Control name="startDateTime" type="datetime-local" required />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>End Date & Time (Optional)</Form.Label>
              <Form.Control name="endDateTime" type="datetime-local" />
            </Form.Group>
          </Col>
        </Row>

        <Form.Group className="mb-3">
          <Form.Label>Image URL (Optional)</Form.Label>
          <Form.Control name="imageUrl" type="url" placeholder="https://..." />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control name="description" as="textarea" rows={3} required />
        </Form.Group>

        <Button type="submit" variant="primary">
          Post Event
        </Button>
      </Form>
    </Card>
  );
}