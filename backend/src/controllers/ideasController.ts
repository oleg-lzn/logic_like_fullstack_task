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

  if (ideas.length === 0) {
    console.log("No ideas with votes for now");
    return res.status(204).json({ message: "No ideas with votes for now" });
  }

  res.json(
    ideas.map((idea) => ({
      id: idea.id,
      title: idea.title,
      content: idea.content,
      votes: idea.votes.length,
    }))
  );
};
