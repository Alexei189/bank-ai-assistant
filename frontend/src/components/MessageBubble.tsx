import type { Message } from "../types/chat";

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  return (
    <div className={`message ${message.role}`}>
      <div className="message-role">
        {message.role === "user" ? "Вы" : "AI Assistant"}
      </div>

      <div>{message.content}</div>
    </div>
  );
}