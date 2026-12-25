export function generateRagAnswer(prompt: string): string {
    if (!prompt.trim()) {
      throw new Error("Prompt cannot be empty");
    }
  
    return "Это тестовый ответ, сформированный mock Generation.";
  }