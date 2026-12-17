import { useState } from "react";
import type { Message } from "../types/chat";
import { MessageList } from "./MessageList";
import { MessageInput } from "./MessageInput";
import { sendMessage } from "../services/chatApi";

export function ChatWindow() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: crypto.randomUUID(),
      role: "assistant",
      content: "Привет! Чем могу помочь?",
      createdAt: new Date(),
    },
  ]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSend(message: string) {
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: message,
      createdAt: new Date(),
    };

    setMessages((previous) => [...previous, userMessage]);
    setLoading(true);
    setError(null);

    try {
      const answer = await sendMessage(message);

      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: answer,
        createdAt: new Date(),
      };

      setMessages((previous) => [...previous, assistantMessage]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Не удалось получить ответ"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="chat-window">
      <header className="chat-header">
        <h1>Bank AI Assistant</h1>
        <p>AI-помощник по банковским продуктам</p>
      </header>

      <MessageList messages={messages} />

      {loading && <p>AI готовит ответ...</p>}

      {error && <p className="chat-error">{error}</p>}

      <MessageInput
        onSend={handleSend}
        disabled={loading}
      />
    </main>
  );
}