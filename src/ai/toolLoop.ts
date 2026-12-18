import { executeTool } from "./toolExecutor.js";

export function runToolLoop(userMessage: string) {
  const message = userMessage.toLowerCase();

  // Сначала проверяем запросы на поиск документов
  if (
    message.includes("документ") ||
    message.includes("открыть") ||
    message.includes("найди")
  ) {
    const toolResult = executeTool("searchDocuments", {
      query: "открытия"
    });

    return {
      tool: "searchDocuments",
      result: toolResult
    };
  }

  // Затем проверяем запросы о продуктах
  if (message.includes("счёт") || message.includes("счет")) {
    const toolResult = executeTool("getProductInfo", {
      productName: "Накопительный счёт"
    });

    return {
      tool: "getProductInfo",
      result: toolResult
    };
  }

  return {
    tool: null,
    result: {
      message: "Подходящий инструмент не найден"
    }
  };
}