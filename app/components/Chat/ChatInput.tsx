"use client";

import { useState, useEffect } from "react";

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  disabled?: boolean;
}

const placeholderCommands = [
  "/projects",
  "/resume",
  "/contact",
  "/about",
  "/skills",
  "tell me about your work",
  "what did you do at Purdue?",
  "what are you passionate about?",
];

export default function ChatInput({ value, onChange, onSend, disabled }: ChatInputProps) {
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [displayedPlaceholder, setDisplayedPlaceholder] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const currentCommand = placeholderCommands[placeholderIndex];

    if (isTyping) {
      if (displayedPlaceholder.length < currentCommand.length) {
        const timeout = setTimeout(() => {
          setDisplayedPlaceholder(currentCommand.slice(0, displayedPlaceholder.length + 1));
        }, 80);
        return () => clearTimeout(timeout);
      } else {
        // Pause before deleting
        const timeout = setTimeout(() => {
          setIsTyping(false);
        }, 2000);
        return () => clearTimeout(timeout);
      }
    } else {
      if (displayedPlaceholder.length > 0) {
        const timeout = setTimeout(() => {
          setDisplayedPlaceholder(displayedPlaceholder.slice(0, -1));
        }, 50);
        return () => clearTimeout(timeout);
      } else {
        // Move to next command
        setPlaceholderIndex((placeholderIndex + 1) % placeholderCommands.length);
        setIsTyping(true);
      }
    }
  }, [displayedPlaceholder, isTyping, placeholderIndex]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !disabled) {
      onSend();
    }
  };

  return (
    <div className="px-8 py-6 border-t border-accent-border">
      <div className="flex items-center gap-3">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          placeholder={displayedPlaceholder}
          className="flex-1 bg-transparent border-none outline-none text-base text-text-primary placeholder:text-text-tertiary font-mono focus:ring-0"
        />
        <button
          onClick={onSend}
          disabled={disabled || !value.trim()}
          className="px-4 py-2 text-sm text-accent-blue hover:bg-accent-blue hover:bg-opacity-10 rounded-apple transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Send
        </button>
      </div>
    </div>
  );
}
