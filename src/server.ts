import "dotenv/config";
import express from "express";
import { chatRouter } from "./api/chat.js";

const app = express();

app.use(express.json());

app.use("/api/chat", chatRouter);

app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "bank-ai-assistant"
  });
});

const port = Number(process.env.PORT ?? 3000);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
