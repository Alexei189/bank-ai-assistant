export const toolDefinitions = [
    {
      type: "function",
      name: "getProductInfo",
      description:
        "Получает информацию о банковском продукте.",
      parameters: {
        type: "object",
        properties: {
          productName: {
            type: "string",
            description: "Название банковского продукта"
          }
        },
        required: ["productName"],
        additionalProperties: false
      },
      strict: true
    },
    {
      type: "function",
      name: "searchDocuments",
      description:
        "Ищет информацию во внутренних банковских документах.",
      parameters: {
        type: "object",
        properties: {
          query: {
            type: "string",
            description: "Поисковый запрос"
          }
        },
        required: ["query"],
        additionalProperties: false
      },
      strict: true
    }
  ] as const;