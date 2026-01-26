"use client";

import { useMemo } from "react";

interface EasterEggsProps {
  text: string;
}

const keywords = {
  Claude: "rainbow-sweep",
  Apple: "rainbow-stripes",
  agentic: "cursor-carets",
  Purdue: "purdue-colors",
  code: "sage-highlight",
};

export default function EasterEggs({ text }: EasterEggsProps) {
  const processedText = useMemo(() => {
    // Split text into segments, preserving word boundaries
    const pattern = /\b(Claude|Apple|agentic|Purdue|code)\b/g;
    const parts: (string | { word: string; animation: string })[] = [];
    let lastIndex = 0;

    let match;
    while ((match = pattern.exec(text)) !== null) {
      // Add text before match
      if (match.index > lastIndex) {
        parts.push(text.slice(lastIndex, match.index));
      }

      // Add matched keyword with animation
      const word = match[0];
      const animation = keywords[word as keyof typeof keywords];
      parts.push({ word, animation });

      lastIndex = match.index + word.length;
    }

    // Add remaining text
    if (lastIndex < text.length) {
      parts.push(text.slice(lastIndex));
    }

    return parts;
  }, [text]);

  return (
    <>
      {processedText.map((part, index) => {
        if (typeof part === "string") {
          return <span key={index}>{part}</span>;
        }

        const { word, animation } = part;
        return (
          <span key={index} className={`easter-egg-${animation}`}>
            {word}
          </span>
        );
      })}
    </>
  );
}
