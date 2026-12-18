import { searchDocuments } from "./searchDocuments.js";

console.log("Search: банковский счёт");

console.log(
  searchDocuments("банковский счёт")
);

console.log("Search: unknown topic");

console.log(
  searchDocuments("криптовалюта")
);

console.log("Search: empty query");

console.log(
  searchDocuments("")
);