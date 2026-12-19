'use client';

import { useSession } from 'next-auth/react'; // v5 compatible
import { Button, Card, Col, Container, Form, Row } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import swal from 'sweetalert';
import { redirect, useRouter } from 'next/navigation';
import { addPost } from '@/lib/dbActions';
import LoadingSpinner from '@/components/LoadingSpinner';
import { AddPostFormData, AddPostSchema } from '@/lib/validationSchemas';
import { Interest } from '@prisma/client';
import React from 'react';


const AddPostForm: React.FC = () => {
  const { data: session, status } = useSession();
  const router = useRouter();
  // console.log('AddPostForm', status, session);
  const currentUser = session?.user?.email || '';
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      categories: [],
      endDateTime: null,
      imageUrl: null,
      authorEmail: currentUser,
    },
    resolver: yupResolver(AddPostSchema),
  });
  React.useEffect(() => {
    if (currentUser) {
      setValue('authorEmail', currentUser);
    }
  }, [currentUser, setValue]);

  const onSubmit = async (data: AddPostFormData) => {
  // console.log(`onSubmit data: ${JSON.stringify(data, null, 2)}`);
  try {
    await addPost(data);
  } catch (e: unknown) {
    if (e instanceof Error) {
      await swal("Oops!", `${e.message} Please refresh the page and try again.`, "error");
    } else {
      await swal("Oops!", "Something went wrong!", "error");
    }
    return;
  }
  await swal('Success', 'Your event has been successfully posted!', 'success', {
    timer: 2000,
  });
  router.push('/home');
  router.refresh(); // Refresh the page to show the new post
};

  if (status === 'loading') {
    return <LoadingSpinner />;
  }
  if (status === 'unauthenticated') {
    redirect('/auth/signin');
  }

  return (
    <Container className="py-3">
      <Row className="justify-content-center">
        <Col xs={8}>
          <Col className="text-center">
            <h2>Post a New Event</h2>
          </Col>
          <Card>
            <Card.Body>
              <Form onSubmit={handleSubmit(onSubmit)}>
                <Form.Group>
                  <Form.Label>Title</Form.Label>
                  <input
                    type="text"
                    {...register('title')}
                    className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                  />
                  <div className="invalid-feedback">{errors.title?.message}</div>
                </Form.Group>
                <Form.Group>
                  <Form.Label>Description</Form.Label>
                  <textarea
                    {...register('description')}
                    className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                    rows={4}
                  />
                  <div className="invalid-feedback">{errors.description?.message}</div>
                </Form.Group>
                <Form.Group>
                  <Form.Label>Start Date and Time</Form.Label>
                  <input
                    type="datetime-local"
                    {...register('startDateTime')}
                    className={`form-control ${errors.startDateTime ? 'is-invalid' : ''}`}
                  />
                  <div className="invalid-feedback">{errors.startDateTime?.message}</div>
                </Form.Group>
                <Form.Group>
                  <Form.Label>End Date and Time (optional)</Form.Label>
                  <input
                    type="datetime-local"
                    {...register('endDateTime')}
                    className={`form-control ${errors.endDateTime ? 'is-invalid' : ''}`}
                  />
                  <div className="invalid-feedback">{errors.endDateTime?.message}</div>
                </Form.Group>
                <Form.Group>
                  <Form.Label>Location</Form.Label>
                  <input
                    type="text"
                    {...register('location')}
                    className={`form-control ${errors.location ? 'is-invalid' : ''}`}
                  />
                  <div className="invalid-feedback">{errors.location?.message}</div>
                </Form.Group>
                <Form.Group>
                  <Form.Label>Image URL (optional)</Form.Label>
                  <input
                    type="url"
                    {...register('imageUrl')}
                    className={`form-control ${errors.imageUrl ? 'is-invalid' : ''}`}
                  />
                  <div className="invalid-feedback">{errors.imageUrl?.message}</div>
                </Form.Group>
                <Form.Group>
                  <Form.Label>Categories</Form.Label>
                  <select
                    multiple
                    {...register('categories')}
                    className={`form-control ${errors.categories ? 'is-invalid' : ''}`}
                  >
                    {Object.values(Interest).map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                  <div className="invalid-feedback">{errors.categories?.message}</div>
                </Form.Group>
                {/* todo: fetch user email on server side so it can't be tampered with */}
                <input type="hidden" {...register('authorEmail')} />
                <Form.Group className="form-group">
                  <Row className="pt-3">
                    <Col>
                      <Button type="submit" variant="primary">
                        Submit
                      </Button>
                    </Col>
                    <Col>
                      <Button type="button" onClick={() => reset()} variant="warning" className="float-right">
                        Reset
                      </Button>
                    </Col>
                  </Row>
                </Form.Group>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AddPostForm;
