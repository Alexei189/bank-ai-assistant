import "dotenv/config";

import { retrieveContext } from "./retrieveContext.js";
import { pool } from "../db/pool.js";

async function testRetrieveContext() {
  try {
    const query = "Для открытия банковского счёта";

    const context = await retrieveContext(query);

    console.log("Retrieved context:");
    console.log(context);
  } catch (error) {
    console.error("Retrieval failed:", error);
  } finally {
    await pool.end();
  }
}

testRetrieveContext();