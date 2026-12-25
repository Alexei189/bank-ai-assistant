import { buildRagPrompt } from "./buildRagPrompt.js";

const query = "Какой документ нужен для открытия счёта?";

const context = [
  "Для открытия счёта нужен документ, удостоверяющий личность.",
  "Клиент должен предоставить необходимые документы."
];

const prompt = buildRagPrompt(query, context);

console.log(prompt);