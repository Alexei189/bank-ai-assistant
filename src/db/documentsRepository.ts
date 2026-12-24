import { pool } from "./pool.js";

export async function getAllDocuments() {
  const result = await pool.query(
    `SELECT id, title, content, category
     FROM documents
     ORDER BY id`
  );

  return result.rows;
}

export async function searchDocuments(query: string) {
    const normalizedQuery = query.trim();
  
    if (!normalizedQuery) {
      return [];
    }
  
    const result = await pool.query(
      `SELECT id, title, content, category
       FROM documents
       WHERE title ILIKE $1 OR content ILIKE $1
       ORDER BY id
        LIMIT 10`,
      [`%${normalizedQuery}%`]
    );
  
    return result.rows;
  }