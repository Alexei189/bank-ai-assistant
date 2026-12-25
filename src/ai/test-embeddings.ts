import { mockEmbedding } from "./embeddings.js";

const text = "Открытие банковского счёта";

const embedding = mockEmbedding(text);

console.log("Original text:", text);
console.log("Embedding:", embedding);
console.log("Vector dimensions:", embedding.length);