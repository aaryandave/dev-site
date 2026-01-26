"use client";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
  index: number;
}

export default function ChatMessage({ role, content, index }: ChatMessageProps) {
  const isUser = role === "user";

  return (
    <div
      className={`mb-4 animate-message-in ${isUser ? "text-right" : "text-left"}`}
      style={{
        animationDelay: `${index * 50}ms`,
      }}
    >
      <div
        className={`inline-block max-w-[80%] px-4 py-3 rounded-apple ${
          isUser
            ? "bg-accent-blue bg-opacity-10 text-accent-blue"
            : "bg-surface-elevated text-text-primary"
        }`}
      >
        <div className="whitespace-pre-wrap text-base leading-relaxed">
          {content}
        </div>
      </div>
    </div>
  );
}
