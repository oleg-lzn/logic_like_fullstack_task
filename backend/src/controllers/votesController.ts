import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
import getClientIp from "../utils/getClientIp";

export const voteForIdea = async (req, res) => {
  const ideaId = req.params.id;
  const ip = getClientIp(req);

  try {
    const votesCount = await prisma.vote.findMany({ where: { ip } });
    console.log(votesCount);
    if (votesCount.length >= 10) {
      return res.status(409).json({ message: "Vote limit exceeded" });
    }

    await prisma.vote.create({
      data: { ip, ideaId },
    });

    return res.status(201).json({ message: "Vote created accepted " });
  } catch (err: any) {
    if (err.code === "P2002") {
      return res.status(409).json({ error: "Already voted for this idea" });
    }
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
};
