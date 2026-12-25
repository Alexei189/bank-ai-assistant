import "dotenv/config";

import { mockEmbedding } from "../ai/embeddings.js";
import { searchSimilarChunks } from "./documentChunksRepository.js";
import { pool } from "./pool.js";

async function testVectorSearch() {
  try {
    const query = "Для открытия банковского счёта";

    const embedding = mockEmbedding(query);

    const results = await searchSimilarChunks(embedding, 3, 0.999);

    console.log("Search results:");

    for (const result of results) {
        console.log({
          id: result.id,
          content: result.content,
          distance: Number(result.distance),
          similarity: Number(result.similarity)
        });
      }
  } catch (error) {
    console.error("Vector search failed:", error);
  } finally {
    await pool.end();
  }
}

testVectorSearch();