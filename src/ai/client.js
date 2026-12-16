/**
 * Клиент модели. Сетевой вызов подключается отдельно,
 * когда выбран провайдер и контракт API.
 */
export function createAiClient(config) {
  return {
    model: config.ai.model,
    async complete(messages) {
      if (!config.ai.apiKey || !config.ai.baseUrl) {
        throw new Error("AI-клиент не настроен: задайте AI_API_KEY и AI_BASE_URL");
      }
      return { messages, text: "" };
    },
  };
}
