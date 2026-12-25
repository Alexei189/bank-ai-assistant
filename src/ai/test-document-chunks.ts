import { createDocumentChunks } from "./documentChunks.js";

const chunks = createDocumentChunks(
  1,
  "Для открытия счёта нужен документ удостоверяющий личность",
  4,
  2
);

console.log(chunks);