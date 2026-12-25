export function buildRagPrompt(
    query: string,
    context: string[]
  ): string {
    const contextText = context
      .map((item, index) => `[${index + 1}] ${item}`)
      .join("\n\n");
  
    return `
  Ты — банковский AI-ассистент.
  Отвечай на вопрос пользователя, используя только предоставленный контекст.
  
  Если контекст не содержит ответа, честно сообщи об этом.
  Не придумывай банковские условия.
  
  Контекст:
  ${contextText}
  
  Вопрос пользователя:
  ${query}
  `;
  }