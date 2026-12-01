'use server';

import { Condition, EventPost, Interest, Stuff } from '@prisma/client';
import { hash } from 'bcrypt';
import { redirect } from 'next/navigation';
import { prisma } from './prisma';

/**
 * Adds a new stuff to the database.
 * @param stuff an object with the following properties: name, quantity, owner, condition.
 */
export async function addStuff(stuff: { name: string; quantity: number; owner: string; condition: string }) {
  // console.log(`addStuff data: ${JSON.stringify(stuff, null, 2)}`);
  let condition: Condition = 'good';
  if (stuff.condition === 'poor') {
    condition = 'poor';
  } else if (stuff.condition === 'excellent') {
    condition = 'excellent';
  } else if (stuff.condition === 'fair') {
    condition = 'fair';
  }
  await prisma.stuff.create({
    data: {
      name: stuff.name,
      quantity: stuff.quantity,
      owner: stuff.owner,
      condition,
    },
  });
  // After adding, redirect to the list page
  redirect('/list');
}

/**
 * Edits an existing stuff in the database.
 * @param stuff an object with the following properties: id, name, quantity, owner, condition.
 */
export async function editStuff(stuff: Stuff) {
  // console.log(`editStuff data: ${JSON.stringify(stuff, null, 2)}`);
  await prisma.stuff.update({
    where: { id: stuff.id },
    data: {
      name: stuff.name,
      quantity: stuff.quantity,
      owner: stuff.owner,
      condition: stuff.condition,
    },
  });
  // After updating, redirect to the list page
  redirect('/list');
}

/**
 * Deletes an existing stuff from the database.
 * @param id the id of the stuff to delete.
 */
export async function deleteStuff(id: number) {
  // console.log(`deleteStuff id: ${id}`);
  await prisma.stuff.delete({
    where: { id },
  });
  // After deleting, redirect to the list page
  redirect('/list');
}

/**
 * Creates a new post.
 * @param post the post to add to the database. Ensure the user's email is passed, rather than the id.
 * @throws Error if the id cannot be resolved from the provided email.
 */
export async function addPost(
  post: Omit<EventPost, 'id' | 'categories' | 'authorId'> & { categories: string[], authorEmail: string },
) {
  const authorId = (await prisma.user.findUnique({where: {
    email: post.authorEmail,
    }}))?.id;
  if (!authorId) {
    // shouldn't happen in regular use, since the user must be signed in to access the form.
    // todo: more graceful error handling--alert user if this somehow happens
    throw new Error('Could not resolve id from author email.');
  }
  /*
  category validation: remove duplicates, then filter for categories that are in Interests
  return type of the function passed to filter is a type predicate:
  <https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates>
   */
  const validCategories = [...new Set(post.categories)].filter((category): category is Interest =>
    Object.values(Interest).includes(category as Interest),
  );
  // Separate out authorEmail so Prisma doesn't throw an error
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { authorEmail, ...dbPost } = post;
  await prisma.eventPost.create({
    data: {
      ...dbPost,
      authorId,
      categories: validCategories, //overrides categories defined in post
    },
  });
  // After adding, redirect to the list page
  redirect('/list');
}

/**
 * Creates a new user in the database.
 * @param credentials an object with the following properties: email, password.
 */
export async function createUser(credentials: { email: string; password: string }) {
  // console.log(`createUser data: ${JSON.stringify(credentials, null, 2)}`);
  const password = await hash(credentials.password, 10);
  await prisma.user.create({
    data: {
      email: credentials.email,
      password,
    },
  });
}

/**
 * Changes the password of an existing user in the database.
 * @param credentials an object with the following properties: email, password.
 */
export async function changePassword(credentials: { email: string; password: string }) {
  // console.log(`changePassword data: ${JSON.stringify(credentials, null, 2)}`);
  const password = await hash(credentials.password, 10);
  await prisma.user.update({
    where: { email: credentials.email },
    data: {
      password,
    },
  });
}
