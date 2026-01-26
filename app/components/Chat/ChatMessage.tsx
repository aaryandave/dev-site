"use client";

import { useEffect, useRef, useState } from "react";
import EasterEggs from "./EasterEggs";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
  index: number;
  isStreaming?: boolean;
}

export default function ChatMessage({ role, content, index, isStreaming = false }: ChatMessageProps) {
  const isUser = role === "user";
  const messageRef = useRef<HTMLDivElement>(null);
  const [opacity, setOpacity] = useState(1);


  // Softer scroll-based fade for older messages
  useEffect(() => {
    const handleScroll = () => {
      if (messageRef.current) {
        const rect = messageRef.current.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const distanceFromBottom = viewportHeight - rect.top;
        const fadeStart = viewportHeight * 0.4; // Start earlier at 40%

        if (distanceFromBottom > fadeStart) {
          const newOpacity = Math.max(0.6, 1 - (distanceFromBottom - fadeStart) / 400); // Gentler slope
          setOpacity(newOpacity);
        } else {
          setOpacity(1);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check on mount

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      ref={messageRef}
      className={`animate-message-in ${isUser ? "text-right" : "text-left"}`}
      style={{
        animationDelay: `${index * 30}ms`,
        opacity: opacity,
        transition: 'opacity 0.3s ease-out',
      }}
    >
      {/* Role label */}
      <div className={`text-xs text-text-tertiary mb-2 font-mono tracking-wider uppercase ${isUser ? "text-right" : "text-left"}`}>
        {isUser ? "You" : "Aaryan"}
      </div>

      {/* Message content - asymmetric widths for movie script feel */}
      <div
        className={`text-base md:text-lg leading-relaxed font-mono inline-block ${
          isUser
            ? "text-text-user ml-auto max-w-[85%]"
            : "text-text-primary mr-auto max-w-[90%]"
        }`}
      >
        <div className="whitespace-pre-wrap">
          {isUser ? <EasterEggs text={content} /> : content}
          {isStreaming && (
            <span className="inline-block w-[2px] h-[1.2em] bg-accent-neutral ml-1 animate-cursor-blink align-middle" />
          )}
        </div>
      </div>
    </div>
  );
}
