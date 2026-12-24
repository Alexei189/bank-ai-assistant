import "dotenv/config";
import { getAllDocuments } from "./documentsRepository.js";
import { pool } from "./pool.js";

async function testDocuments() {
  try {
    const documents = await getAllDocuments();

    console.log("Documents from database:");
    console.log(documents);
  } catch (error) {
    console.error("Failed to get documents:", error);
  } finally {
    await pool.end();
  }
}

testDocuments();