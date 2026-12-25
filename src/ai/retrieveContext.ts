import { mockEmbedding } from "./embeddings.js";
import { searchSimilarChunks } from "../db/documentChunksRepository.js";

export async function retrieveContext(query: string) {
  if (!query.trim()) {
    throw new Error("Query cannot be empty");
  }

  const queryEmbedding = mockEmbedding(query);

  const chunks = await searchSimilarChunks(
    queryEmbedding,
    3,
    0.7
  );

  return chunks.map((chunk) => ({
    content: chunk.content,
    similarity: Number(chunk.similarity),
    documentId: chunk.document_id
  }));
}