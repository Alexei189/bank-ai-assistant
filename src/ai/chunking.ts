export function splitIntoChunks(
  text: string,
  chunkSize: number,
  overlap: number = 0
): string[] {
  if (!text.trim()) {
    throw new Error("Text cannot be empty");
  }

  if (chunkSize <= 0) {
    throw new Error("Chunk size must be positive");
  }

  if (overlap < 0 || overlap >= chunkSize) {
    throw new Error("Overlap must be >= 0 and < chunkSize");
  }

  const words = text.trim().split(/\s+/);
  const chunks: string[] = [];
  const step = chunkSize - overlap;

  for (let i = 0; i < words.length; i += step) {
    const chunk = words.slice(i, i + chunkSize);
  
    if (chunk.length === 0) {
      break;
    }
  
    chunks.push(chunk.join(" "));
  
    if (i + chunkSize >= words.length) {
      break;
    }
  }

  return chunks;
}
