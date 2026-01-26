"use client";

import { useEffect, useState } from "react";

const bioLines = [
  "Software Engineer at Apple working on Agentic SDLC and Platform Engineering for supply chain systems.",
  "Purdue CS grad passionate about applying ML/AI to real-world problems at scale.",
  "Building the next generation of developer tools and intelligent platforms.",
];

export default function BioBanner() {
  const [displayedText, setDisplayedText] = useState<string[]>(["", "", ""]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);

  useEffect(() => {
    if (currentLine >= bioLines.length) return;

    const line = bioLines[currentLine];
    if (currentChar < line.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => {
          const newText = [...prev];
          newText[currentLine] = line.slice(0, currentChar + 1);
          return newText;
        });
        setCurrentChar(currentChar + 1);
      }, 50); // 50ms per character for typewriter effect

      return () => clearTimeout(timeout);
    } else if (currentLine < bioLines.length - 1) {
      // Move to next line after small delay
      const timeout = setTimeout(() => {
        setCurrentLine(currentLine + 1);
        setCurrentChar(0);
      }, 300);

      return () => clearTimeout(timeout);
    }
  }, [currentLine, currentChar]);

  return (
    <div className="px-4 md:px-8 pt-6 md:pt-8 pb-4 md:pb-6 space-y-2 border-b border-accent-border">
      {displayedText.map((line, i) => (
        <p
          key={i}
          className="text-text-secondary text-sm md:text-base leading-relaxed"
          style={{
            opacity: line.length > 0 ? 1 : 0,
            transition: "opacity 0.2s",
          }}
        >
          {line}
          {i === currentLine && currentChar < bioLines[i].length && (
            <span className="inline-block w-[2px] h-[1.2em] bg-accent-blue ml-1 animate-cursor-blink align-middle" />
          )}
        </p>
      ))}
    </div>
  );
}
