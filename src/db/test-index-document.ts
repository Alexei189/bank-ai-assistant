import "dotenv/config";

import { mockEmbedding } from "../ai/embeddings.js";
import { saveChunkEmbedding } from "./documentChunksRepository.js";
import { pool } from "./pool.js";

async function indexDocument() {
  try {
    const result = await pool.query(
      `SELECT id, content
       FROM document_chunks
       WHERE document_id = $1
       ORDER BY chunk_index`,
      [1]
    );

    for (const chunk of result.rows) {
      const embedding = mockEmbedding(chunk.content);

      await saveChunkEmbedding(chunk.id, embedding);

      console.log(`Chunk ${chunk.id} indexed`);
    }

    console.log("Document indexing completed!");
  } catch (error) {
    console.error("Indexing failed:", error);
  } finally {
    await pool.end();
  }
}

indexDocument();