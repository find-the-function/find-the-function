import * as Yup from 'yup';
import { ObjectSchema } from 'yup';
import { Stuff } from '@prisma/client';

export const AddStuffSchema: ObjectSchema<Omit<Stuff, 'id'>> = Yup.object({
  name: Yup.string().required(),
  quantity: Yup.number().positive().required(),
  condition: Yup.string().oneOf(['excellent', 'good', 'fair', 'poor']).required(),
  owner: Yup.string().required(),
});

export const EditStuffSchema: ObjectSchema<Stuff> = AddStuffSchema.concat(Yup.object({
  id: Yup.number().required(),
}));

export interface mockupEvent {
  title: string;
  date: string;
  location: string;
  postedBy: string;
  eventId: string;
}
