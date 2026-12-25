import "dotenv/config";

import { rag } from "./rag.js";
import { pool } from "../db/pool.js";

async function testRag() {
  try {
    const query = "Какой документ нужен для открытия счёта?";

    const answer = await rag(query);

    console.log("User question:", query);
    console.log("RAG answer:", answer);
  } catch (error) {
    console.error("RAG failed:", error);
  } finally {
    await pool.end();
  }
}

testRag();