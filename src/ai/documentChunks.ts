import { splitIntoChunks } from "./chunking.js";

export interface DocumentChunk {
  documentId: number;
  chunkIndex: number;
  content: string;
}

export function createDocumentChunks(
  documentId: number,
  content: string,
  chunkSize: number,
  overlap: number = 0
): DocumentChunk[] {
  const chunks = splitIntoChunks(content, chunkSize, overlap);

  return chunks.map((chunk, index) => ({
    documentId,
    chunkIndex: index,
    content: chunk
  }));
}