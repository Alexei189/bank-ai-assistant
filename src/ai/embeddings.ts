export function mockEmbedding(text: string): number[] {
    const normalizedText = text.trim().toLowerCase();
  
    if (!normalizedText) {
      throw new Error("Text cannot be empty");
    }
  
    const vector = Array.from(
      { length: 5 },
      (_, index) => {
        let sum = 0;
  
        for (let i = index; i < normalizedText.length; i += 5) {
          sum += normalizedText.charCodeAt(i);
        }
  
        return Number((sum / 1000).toFixed(3));
      }
    );
  
    return vector;
  }