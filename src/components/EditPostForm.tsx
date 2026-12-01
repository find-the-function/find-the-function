'use client';

import { Button, Card, Col, Container, Form, Row } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import swal from 'sweetalert';
import { yupResolver } from '@hookform/resolvers/yup';
import { EventPost, Interest } from '@prisma/client';
import { useRouter } from 'next/navigation';
import { EditPostSchema, EditPostFormData } from '@/lib/validationSchemas';
import { editPost } from '@/lib/dbActions';

// Format Date into "YYYY-MM-DDTHH:mm" for <input type="datetime-local" />
function toDateTimeLocal(date?: Date | string | null) {
  if (!date) return '';
  const d = new Date(date);
  const offset = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - offset).toISOString().slice(0, 16);
}

const EditPostForm = ({ post }: { post: EventPost }) => {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EditPostFormData>({
    defaultValues: {
      id: post.id,
      title: post.title,
      description: post.description,
      startDateTime: toDateTimeLocal(post.startDateTime) as unknown as Date,
      endDateTime: post.endDateTime
        ? (toDateTimeLocal(post.endDateTime) as unknown as Date)
        : null,
      location: post.location,
      imageUrl: post.imageUrl || null,
      categories: post.categories || [],
    },
    resolver: yupResolver(EditPostSchema),
  });

  const onSubmit = async (data: EditPostFormData) => {
    await editPost(data);
    await swal('Success', 'Your event has been updated', 'success', {
      timer: 2000,
    });
    router.push('/list');
    router.refresh();
  };

  return (
    <Container className="py-3">
      <Row className="justify-content-center">
        <Col xs={8}>
          <Col className="text-center">
            <h2>Edit Event</h2>
          </Col>
          <Card>
            <Card.Body>
              <Form onSubmit={handleSubmit(onSubmit)}>
                <input type="hidden" {...register('id')} value={post.id} />

                <Form.Group className="mb-2">
                  <Form.Label>Title</Form.Label>
                  <input
                    type="text"
                    {...register('title')}
                    className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                  />
                  <div className="invalid-feedback">{errors.title?.message}</div>
                </Form.Group>

                <Form.Group className="mb-2">
                  <Form.Label>Description</Form.Label>
                  <textarea
                    {...register('description')}
                    className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                    rows={4}
                  />
                  <div className="invalid-feedback">{errors.description?.message}</div>
                </Form.Group>

                <Form.Group className="mb-2">
                  <Form.Label>Start Date and Time</Form.Label>
                  <input
                    type="datetime-local"
                    {...register('startDateTime')}
                    className={`form-control ${errors.startDateTime ? 'is-invalid' : ''}`}
                  />
                  <div className="invalid-feedback">{errors.startDateTime?.message}</div>
                </Form.Group>

                <Form.Group className="mb-2">
                  <Form.Label>End Date and Time (optional)</Form.Label>
                  <input
                    type="datetime-local"
                    {...register('endDateTime')}
                    className={`form-control ${errors.endDateTime ? 'is-invalid' : ''}`}
                  />
                  <div className="invalid-feedback">{errors.endDateTime?.message}</div>
                </Form.Group>

                <Form.Group className="mb-2">
                  <Form.Label>Location</Form.Label>
                  <input
                    type="text"
                    {...register('location')}
                    className={`form-control ${errors.location ? 'is-invalid' : ''}`}
                  />
                  <div className="invalid-feedback">{errors.location?.message}</div>
                </Form.Group>

                <Form.Group className="mb-2">
                  <Form.Label>Image URL (optional)</Form.Label>
                  <input
                    type="url"
                    {...register('imageUrl')}
                    className={`form-control ${errors.imageUrl ? 'is-invalid' : ''}`}
                  />
                  <div className="invalid-feedback">{errors.imageUrl?.message}</div>
                </Form.Group>

                <Form.Group className="mb-3">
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

                <Form.Group className="form-group">
                  <Row className="pt-3">
                    <Col>
                      <Button type="submit" variant="primary">
                        Submit
                      </Button>
                    </Col>
                    <Col>
                      <Button
                        type="button"
                        onClick={() => reset()}
                        variant="warning"
                        className="float-end"
                      >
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

export default EditPostForm;