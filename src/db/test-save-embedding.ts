import "dotenv/config";

import { mockEmbedding } from "../ai/embeddings.js";
import { saveChunkEmbedding } from "./documentChunksRepository.js";
import { pool } from "./pool.js";

async function testSaveEmbedding() {
  try {
    const text = "Для открытия счёта нужен";

    const embedding = mockEmbedding(text);

    await saveChunkEmbedding(1, embedding);

    console.log("Embedding saved successfully!");
    console.log("Embedding:", embedding);
  } catch (error) {
    console.error("Failed to save embedding:", error);
  } finally {
    await pool.end();
  }
}

testSaveEmbedding();