import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import { getAllIdeas, getIdeasWithVotes } from "./controllers/ideasController";
import { voteForIdea } from "./controllers/votesController";

dotenv.config();
const prisma = new PrismaClient();
const app = express();

const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { error: "Too many requests, please try again later" },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(globalLimiter);
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3006;

// to delete
app.get("/", async (req, res) => {
  console.log("Hello from server");
  res.send("Hello From Server");
});

// Все идеи
app.get("/allideas", getAllIdeas);

// Идеи с голосами
app.get("/ideas", getIdeasWithVotes);

// Проголосовать и проверить лимит
app.post("/ideas/:id/vote", voteForIdea);

app.listen(PORT, () => {
  console.log(`server is listening on port ${PORT}`);
});
