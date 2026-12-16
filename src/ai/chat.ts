import { openai, modelName } from "./client.ts";

export async function generateAnswer(message: string) {
  const response = await openai.responses.create({
    model: modelName,
    instructions:
      "You are a helpful banking assistant. " +
      "Answer clearly and do not invent banking policies.",
    input: message
  });

  return response.output_text;
}