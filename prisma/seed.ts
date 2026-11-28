import { PrismaClient } from "@prisma/client";
import { DEFAULT_CONTENT } from "../lib/site-copy";

const prisma = new PrismaClient();

async function main() {
  for (const [key, value] of Object.entries(DEFAULT_CONTENT)) {
    await prisma.content.upsert({
      where: { key },
      update: {},
      create: { key, value },
    });
  }
}

main()
  .catch((error) => {
    console.error("Could not seed the website content:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
