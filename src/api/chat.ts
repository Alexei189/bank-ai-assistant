import { Router } from "express";
import { z } from "zod";
import { generateAnswer } from "../ai/chat.js";

export const chatRouter = Router();

const chatSchema = z.object({
  message: z.string().trim().min(1).max(4000)
});

chatRouter.post("/", async (req, res) => {
  const parsed = chatSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      error: "Invalid request",
      details: parsed.error.flatten()
    });
  }

  try {
    const answer = await generateAnswer(parsed.data.message);

    return res.json({
      answer
    });
  } catch (error) {
    console.error("LLM request failed:", error);

    return res.status(502).json({
      error: "AI service is temporarily unavailable"
    });
  }
});