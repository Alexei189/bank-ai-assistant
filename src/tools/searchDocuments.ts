import { documents } from "./documents.js";

export function searchDocuments(query: string) {
  const normalizedQuery = query
    .trim()
    .toLowerCase();

  if (!normalizedQuery) {
    return {
      success: false,
      error: "Search query cannot be empty"
    };
  }

  const queryWords = normalizedQuery
    .split(/\s+/)
    .filter((word) => word.length > 2);

  const results = documents.filter((document) => {
    const searchableText =
      `${document.title} ${document.content} ${document.category}`
        .toLowerCase();

    return queryWords.some((word) =>
      searchableText.includes(word)
    );
  });

  return {
    success: true,
    results
  };
}