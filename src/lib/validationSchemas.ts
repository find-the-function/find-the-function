import * as Yup from 'yup';
import { ObjectSchema } from 'yup';
import { EventPost, Stuff, Interest } from '@prisma/client';

export const AddStuffSchema: ObjectSchema<Omit<Stuff, 'id'>> = Yup.object({
  name: Yup.string().required(),
  quantity: Yup.number().positive().required(),
  condition: Yup.string().oneOf(['excellent', 'good', 'fair', 'poor']).required(),
  owner: Yup.string().required(),
});

export const EditStuffSchema: ObjectSchema<Stuff> = AddStuffSchema.concat(Yup.object({
  id: Yup.number().required(),
}));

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
