import { prisma } from './lib/prisma';
import { Role, Condition, Interest } from '@prisma/client';
import { hash } from 'bcrypt';
import * as config from '../config/settings.development.json';

async function main() {
  console.log('Seeding the database');
  const password = await hash('changeme', 10);
  config.defaultAccounts.forEach(async (account) => {
    const role = account.role as Role || Role.USER;
    const interests = account.interests as Interest[];
    console.log(`  Creating user: ${account.email} with role: ${role}`);
    await prisma.user.upsert({
      where: { email: account.email },
      update: {},
      create: {
        email: account.email,
        password,
        role,
        interests,
      },
    });
    // console.log(`  Created user: ${user.email} with role: ${user.role}`);
  });
  for (const data of config.defaultData) {
    const condition = data.condition as Condition || Condition.good;
    console.log(`  Adding stuff: ${JSON.stringify(data)}`);

    await prisma.stuff.upsert({
      where: { id: config.defaultData.indexOf(data) + 1 },
      update: {},
      create: {
        name: data.name,
        quantity: data.quantity,
        owner: data.owner,
        condition,
      },
    });
  }
  for (const post of config.defaultPosts) {
    const authorId = (await prisma.user.findUnique({
      where: { email: config.defaultAccounts[0].email}
    }))?.id;
    const categories = post.categories as Interest[] ?? ["Other"];
    console.log(`Adding post: ${post.title}`);

    await prisma.eventPost.upsert({
      where: { id: post.id },
      update: {},
      create: {
        id: post.id,
        title: post.title,
        description: post.description,
        startDateTime: post.startDateTime,
        endDateTime: post.endDateTime,
        location: post.location,
        imageUrl: post.imageUrl,
        categories,
        author: { connect: { id: authorId }},
      },
    })
  }
}
main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
