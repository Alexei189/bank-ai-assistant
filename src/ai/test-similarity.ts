import { mockEmbedding } from "./embeddings.js";
import { cosineSimilarity } from "./similarity.js";

const textA = "Открытие банковского счёта";
const textB = "Открытие банковского счёта";
const textC = "Потребительский кредит";

const vectorA = mockEmbedding(textA);
const vectorB = mockEmbedding(textB);
const vectorC = mockEmbedding(textC);

console.log(
  "Similarity A-B:",
  cosineSimilarity(vectorA, vectorB)
);

console.log(
  "Similarity A-C:",
  cosineSimilarity(vectorA, vectorC)
);

try {
    cosineSimilarity([1, 2], [1, 2, 3]);
  } catch (error) {
    console.log("Different dimensions:", (error as Error).message);
  }
  
  try {
    cosineSimilarity([0, 0], [1, 2]);
  } catch (error) {
    console.log("Zero vector:", (error as Error).message);
  }