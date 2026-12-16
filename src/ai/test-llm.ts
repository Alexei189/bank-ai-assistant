
import "dotenv/config";
import { generateAnswer } from "./chat.js";

async function main() {
  try {
    console.log("Sending request to LLM...");

    const answer = await generateAnswer(
      "What documents are usually required to open a bank account?"
    );

    console.log("\nLLM response:");
    console.log(answer);
  } catch (error) {
    console.error("LLM request failed:");

    if (error instanceof Error) {
      console.error(error.message);
    } else {
      console.error(error);
    }

    process.exitCode = 1;
  }
}

main();
