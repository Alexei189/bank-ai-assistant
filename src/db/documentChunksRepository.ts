import { pool } from "./pool.js";
import type { DocumentChunk } from "../ai/documentChunks.js";

export async function saveDocumentChunks(
  chunks: DocumentChunk[]
) {
  for (const chunk of chunks) {
    await pool.query(
      `INSERT INTO document_chunks (
        document_id,
        chunk_index,
        content
      )
      VALUES ($1, $2, $3)
      ON CONFLICT (document_id, chunk_index)
      DO UPDATE SET content = EXCLUDED.content`,
      [
        chunk.documentId,
        chunk.chunkIndex,
        chunk.content
      ]
    );
  }
}

export async function saveChunkEmbedding(
    chunkId: number,
    embedding: number[]
  ) {
    await pool.query(
      `UPDATE document_chunks
       SET embedding = $1
       WHERE id = $2`,
      [
        JSON.stringify(embedding),
        chunkId
      ]
    );
  }

  export async function searchSimilarChunks(
    embedding: number[],
    limit: number = 3,
    minSimilarity: number = 0.7
  ) {
    const result = await pool.query(
        `SELECT
           id,
           document_id,
           chunk_index,
           content,
           embedding <=> $1::vector AS distance,
           1 - (embedding <=> $1::vector) AS similarity
         FROM document_chunks
         WHERE embedding IS NOT NULL
           AND 1 - (embedding <=> $1::vector) >= $3
         ORDER BY embedding <=> $1::vector
         LIMIT $2`,
        [JSON.stringify(embedding), limit, minSimilarity]
      );
  
    return result.rows;
  }