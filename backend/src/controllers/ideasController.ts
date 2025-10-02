import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const getAllIdeas = async (req, res) => {
  const allIdeas = await prisma.idea.findMany({});
  res.json(allIdeas);
};

export const getIdeasWithVotes = async (req, res) => {
  const ideas = await prisma.idea.findMany({
    where: {
      votes: {
        some: {},
      },
    },
    include: { votes: true },
  });

  return res.status(200).json(
    ideas.map((idea) => ({
      id: idea.id,
      title: idea.title,
      content: idea.content,
      createdAt: idea.createdAt,
      votes: idea.votes.length,
    }))
  );
};
