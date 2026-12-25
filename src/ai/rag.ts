import { prepareRagPrompt } from "./prepareRagPrompt.js";
import { generateRagAnswer } from "./generateRagAnswer.js";

export async function rag(query: string) {
  const prompt = await prepareRagPrompt(query);

  const answer = generateRagAnswer(prompt);

  return answer;
}