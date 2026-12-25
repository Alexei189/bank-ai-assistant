import "dotenv/config";

import { createDocumentChunks } from "../ai/documentChunks.js";
import { saveDocumentChunks } from "./documentChunksRepository.js";
import { pool } from "./pool.js";

async function testDocumentChunks() {
  try {
    const chunks = createDocumentChunks(
      1,
      "Для открытия счёта нужен документ удостоверяющий личность",
      4,
      2
    );

    await saveDocumentChunks(chunks);

    console.log("Chunks saved successfully!");
    console.log(chunks);
  } catch (error) {
    console.error("Failed to save chunks:", error);
  } finally {
    await pool.end();
  }
}

testDocumentChunks();