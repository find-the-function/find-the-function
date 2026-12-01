import * as Yup from 'yup';
import { ObjectSchema } from 'yup';
import { Stuff, Interest } from '@prisma/client';

export const AddStuffSchema: ObjectSchema<Omit<Stuff, 'id'>> = Yup.object({
  name: Yup.string().required(),
  quantity: Yup.number().positive().required(),
  condition: Yup.string().oneOf(['excellent', 'good', 'fair', 'poor']).required(),
  owner: Yup.string().required(),
});

export const EditStuffSchema: ObjectSchema<Stuff> = AddStuffSchema.concat(Yup.object({
  id: Yup.number().required(),
}));

export const AddPostSchema = {
  title: Yup.string().required(),
  description: Yup.string().required(),
  startDateTime: Yup.date().required(),
  endDateTime: Yup.date().optional(),
  location: Yup.string().required(),
  imageUrl: Yup.string().optional(),
  categories: Yup.array().of(Yup.string().oneOf(Object.values(Interest))),
  authorEmail: Yup.string().email().required(),
}

export interface mockupEvent {
  title: string;
  date: string;
  location: string;
  postedBy: string;
  eventId: string;
}
