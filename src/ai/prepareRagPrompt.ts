import { retrieveContext } from "./retrieveContext.js";
import { buildRagPrompt } from "./buildRagPrompt.js";

export async function prepareRagPrompt(query: string) {
  const context = await retrieveContext(query);

  const contextTexts = context.map(
    (chunk) => chunk.content
  );

  return buildRagPrompt(query, contextTexts);
}