import "dotenv/config";
import { searchDocuments } from "./documentsRepository.js";
import { pool } from "./pool.js";

async function testSearchDocuments() {
  try {
    const documents = await searchDocuments("счёт");

    console.log("Search results:");
    console.log(documents);
  } catch (error) {
    console.error("Search failed:", error);
  } finally {
    await pool.end();
  }
}

testSearchDocuments();
