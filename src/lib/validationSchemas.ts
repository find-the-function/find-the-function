import * as Yup from 'yup';
import { ObjectSchema } from 'yup';
import { EventPost, Interest } from '@prisma/client';

export type AddPostFormData = Omit<EventPost, 'id' | 'categories' | 'authorId'> & {
  categories: string[];
  authorEmail: string;
};

export const AddPostSchema: ObjectSchema<AddPostFormData> = Yup.object({
  title: Yup.string().required(),
  description: Yup.string().required(),
  startDateTime: Yup.date().required(),
  endDateTime: Yup.date()
    .nullable()
    .transform((value, originalValue) => (originalValue === '' ? null : value))
    .default(null),
  location: Yup.string().required(),
  imageUrl: Yup.string()
    .nullable()
    .transform((value, originalValue) => (originalValue === '' ? null : value))
    .default(null),
  categories: Yup.array().of(Yup.string().oneOf(Object.values(Interest)).required()).default([]),
  authorEmail: Yup.string().email().required(),
});

export interface mockupEvent {
  title: string;
  date: string;
  location: string;
  postedBy: string;
  eventId: string;
}

export const EditPostSchema = Yup.object({
  id: Yup.string().required(),
  title: Yup.string().required('Title is required'),
  description: Yup.string().required('Description is required'),
  startDateTime: Yup.date().required('Start date and time is required'),
  endDateTime: Yup.date()
    .nullable()
    .transform((value, originalValue) => (originalValue === '' ? null : value)),
  location: Yup.string().required('Location is required'),
  imageUrl: Yup.string()
    .url('Must be a valid URL')
    .nullable()
    .transform((value, originalValue) => (originalValue === '' ? null : value)),
  categories: Yup.array().of(Yup.mixed<Interest>().oneOf(Object.values(Interest)).required()).default([]),
});

export type EditPostFormData = Yup.InferType<typeof EditPostSchema>;

