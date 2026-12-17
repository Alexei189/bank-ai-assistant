interface ChatResponse {
  answer: string;
}

const API_URL = "http://localhost:3000";

export async function sendMessage(
  message: string
): Promise<string> {
  const response = await fetch(`${API_URL}/api/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message }),
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  const data: ChatResponse = await response.json();

  return data.answer;
}