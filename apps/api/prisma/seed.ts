import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const ideas = await prisma.idea.createMany({
    data: Array.from({ length: 20 }, (_, index) => ({
      title: `Idea ${index + 1}`,
      content: `Content ${index + 1}`,
    })),
  });

  // eslint-disable-next-line no-console
  console.log({ ideas });
}
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
