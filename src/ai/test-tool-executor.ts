import { executeTool } from "./toolExecutor.js";

// Тест 1: получение информации о продукте
const productResult = executeTool("getProductInfo", {
  productName: "Накопительный счёт"
});

console.log("PRODUCT RESULT:", productResult);

// Тест 2: поиск документа
const documentResult = executeTool("searchDocuments", {
  query: "открытия"
});

console.log("DOCUMENT RESULT:", documentResult);

// Тест 3: неизвестный инструмент
try {
  executeTool("unknownTool", {});
} catch (error) {
  console.log(
    "UNKNOWN TOOL ERROR:",
    error instanceof Error ? error.message : error
  );
}