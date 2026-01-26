"use client";

import { useState, useEffect, useRef } from "react";

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  disabled?: boolean;
  onCollapse?: () => void;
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

const keywords = {
  Claude: "rainbow-sweep",
  Apple: "rainbow-stripes",
  agentic: "cursor-carets",
  Purdue: "purdue-colors",
  code: "sage-highlight",
};

export default function ChatInput({ value, onChange, onSend, disabled, onCollapse }: ChatInputProps) {
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [displayedPlaceholder, setDisplayedPlaceholder] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Typewriter placeholder effect (only when expanded)
  useEffect(() => {
    if (!isExpanded) return;

    const currentCommand = placeholderCommands[placeholderIndex];

    if (isTyping) {
      if (displayedPlaceholder.length < currentCommand.length) {
        const timeout = setTimeout(() => {
          setDisplayedPlaceholder(currentCommand.slice(0, displayedPlaceholder.length + 1));
        }, 80);
        return () => clearTimeout(timeout);
      } else {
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
        setPlaceholderIndex((placeholderIndex + 1) % placeholderCommands.length);
        setIsTyping(true);
      }
    }
  }, [displayedPlaceholder, isTyping, placeholderIndex, isExpanded]);

  // Detect scroll to collapse ONLY if no text typed
  useEffect(() => {
    const handleScroll = () => {
      // Keep expanded if user has typed anything
      if (window.scrollY > 10 && isExpanded && !value) {
        setIsExpanded(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isExpanded, value]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !disabled && value.trim()) {
      onSend();
      // Collapse after send
      setIsExpanded(false);
      setDisplayedPlaceholder("");
      setIsTyping(true);
      onCollapse?.();
    }
  };

  const handleFocus = () => {
    setIsExpanded(true);
  };

  const handleBlur = () => {
    // Don't collapse if there's text - user is actively typing
    if (!value) {
      setIsExpanded(false);
      setDisplayedPlaceholder("");
      setIsTyping(true);
    }
  };

  const handleClick = () => {
    setIsExpanded(true);
    inputRef.current?.focus();
  };

  // Apply easter egg styling to input text
  const getInputTextWithEasterEggs = () => {
    if (!value) return null;

    const pattern = /\b(Claude|Apple|agentic|Purdue|code)\b/gi;
    const match = value.match(pattern);

    return match ? match[0] : null;
  };

  const matchedKeyword = getInputTextWithEasterEggs();
  const easterEggClass = matchedKeyword
    ? `easter-egg-${keywords[matchedKeyword as keyof typeof keywords]}`
    : '';

  return (
    <div className="fixed bottom-6 md:bottom-8 left-0 right-0 px-4 md:px-8 lg:px-16 pb-6 md:pb-8 pb-safe z-20">
      <div className={`mx-auto transition-all duration-300 ${
        isExpanded ? 'max-w-3xl' : 'max-w-[200px]'
      }`}>
        <div
          onClick={!isExpanded ? handleClick : undefined}
          className={`bg-surface border border-accent-border backdrop-blur-sm transition-all duration-300 rounded-full ${
            isExpanded
              ? 'cursor-auto shadow-2xl'
              : 'cursor-pointer shadow-xl'
          }`}
        >
          <div className={`flex items-center gap-3 transition-all duration-300 ${
            isExpanded ? 'px-6 py-4' : 'px-4 py-2'
          }`}>
            <input
              ref={inputRef}
              type="text"
              value={value}
              onChange={(e) => {
                onChange(e.target.value);
                // Expand when user starts typing from collapsed state
                if (!isExpanded && e.target.value) {
                  setIsExpanded(true);
                }
              }}
              onKeyDown={handleKeyDown}
              onFocus={handleFocus}
              onBlur={handleBlur}
              disabled={disabled}
              placeholder={isExpanded ? displayedPlaceholder : "..."}
              autoComplete="off"
              name="message"
              aria-label="Type your message"
              className={`flex-1 bg-transparent border-none outline-none text-text-primary placeholder:text-text-tertiary font-mono focus-visible:ring-0 transition-all ${easterEggClass} ${
                isExpanded ? 'text-base' : 'text-sm collapsed-placeholder'
              }`}
              style={{ fontSize: isExpanded ? '16px' : '14px' }}
            />
            {isExpanded && (
              <button
                onClick={() => {
                  if (!disabled && value.trim()) {
                    onSend();
                    // Collapse after send
                    setIsExpanded(false);
                    setDisplayedPlaceholder("");
                    setIsTyping(true);
                    onCollapse?.();
                  }
                }}
                disabled={disabled || !value.trim()}
                aria-label="Send message"
                className="px-5 py-2 min-h-[48px] md:min-h-0 text-sm text-accent-neutral hover:text-text-primary transition-colors duration-200 disabled:opacity-30 disabled:cursor-not-allowed font-mono uppercase tracking-wider touch-manipulation"
              >
                Send
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
