import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const ids = [
  "5c1b3abb-543b-4339-a871-855ebf84fa3c",
  "9fd67fe9-09a6-4126-91ff-edda8e2a7391",
  "7efe728d-c727-4f73-bdc4-7f7d1dfdbea1",
  "6285514a-04a6-4c9e-8f2d-1546ab26dc44",
  "045d36d5-b11c-4dbe-944b-23c4352ba08e",
  "179dd283-3679-4185-86bd-192a9ed8553a",
  "f2594f2e-fa32-469e-888b-3423256da00a",
  "b7f5ec04-3f44-4e09-b12d-247ed90fba5c",
  "5deb3a5e-947a-4055-a55b-697e66b3f79c",
  "9fcdd86a-0d5f-409d-b9bc-9a1285b500f6",
];

const allIdeasIds = [
  "5c1b3abb-543b-4339-a871-855ebf84fa3c",
  "9fd67fe9-09a6-4126-91ff-edda8e2a7391",
  "7efe728d-c727-4f73-bdc4-7f7d1dfdbea1",
  "6285514a-04a6-4c9e-8f2d-1546ab26dc44",
  "045d36d5-b11c-4dbe-944b-23c4352ba08e",
  "179dd283-3679-4185-86bd-192a9ed8553a",
  "f2594f2e-fa32-469e-888b-3423256da00a",
  "b7f5ec04-3f44-4e09-b12d-247ed90fba5c",
  "5deb3a5e-947a-4055-a55b-697e66b3f79c",
  "9fcdd86a-0d5f-409d-b9bc-9a1285b500f6",
  "c34fee3f-3612-4a01-937d-3d93e2bf5fda",
  "0cf4d033-4a59-4334-b7f4-4dcad410b3e0",
  "e87ed176-e04f-4fd6-8f4f-565e6b482b6a",
  "2eff5e61-1833-4430-8d13-b8b2a0238fd3",
  "bd0d803d-5f7c-4a75-9661-633e4e781d67",
  "2b2e60f9-582c-4392-a127-6771c7233716",
  "a612d83d-eade-4021-a47c-c890a78b64c2",
  "2da7b877-8274-40bc-93cb-f018d5b5e24d",
  "7edf7ae1-b780-4f54-8d16-38d5360bf4f8",
  "dd068f12-661e-4295-baf7-74be2e86ed55",
];

export async function voter() {
  for (const id of ids) {
    await prisma.vote.create({
      data: {
        ideaId: id,
        ip: "::1",
      },
    });
    console.log(`Voted for idea ${id}`);
  }
}

voter()
  .then(() => {
    console.log("Votes added!");
    prisma.$disconnect();
  })
  .catch((err) => {
    console.error(err);
    prisma.$disconnect();
  });
