import "dotenv/config";

import { prepareRagPrompt } from "./prepareRagPrompt.js";
import { pool } from "../db/pool.js";

async function testPrepareRag() {
  try {
    const query = "Какой документ нужен для открытия счёта?";

    const prompt = await prepareRagPrompt(query);

    console.log("Prepared RAG prompt:");
    console.log(prompt);
  } catch (error) {
    console.error("RAG preparation failed:", error);
  } finally {
    await pool.end();
  }
}

testPrepareRag();