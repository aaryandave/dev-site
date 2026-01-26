"use client";

import { useState, useRef, useEffect } from "react";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const BIO_MESSAGE = `Software Engineer at Apple working on Agentic SDLC and Platform Engineering for supply chain systems.

Purdue CS grad passionate about applying ML/AI to real-world problems at scale.

Building the next generation of developer tools and intelligent platforms.`;

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [streamingContent, setStreamingContent] = useState("");
  const [bioStreaming, setBioStreaming] = useState(true);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  // Stream in the bio on page load with initial delay
  useEffect(() => {
    const initialDelay = setTimeout(() => {
      let currentIndex = 0;
      const streamInterval = setInterval(() => {
        if (currentIndex < BIO_MESSAGE.length) {
          setStreamingContent(BIO_MESSAGE.slice(0, currentIndex + 1));
          currentIndex++;
        } else {
          clearInterval(streamInterval);
          setMessages([{ role: "assistant", content: BIO_MESSAGE }]);
          setStreamingContent("");
          setBioStreaming(false);
        }
      }, 15); // 15ms per character

      return () => clearInterval(streamInterval);
    }, 300); // 300ms pause creates anticipation

    return () => clearTimeout(initialDelay);
  }, []);

  const scrollToBottom = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingContent]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);
    setStreamingContent("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage],
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to send message");
      }

      const data = await res.json();

      // Small delay to show loading indicator before streaming starts
      await new Promise(resolve => setTimeout(resolve, 300));

      // Simulate streaming character by character
      if (data.content) {
        const fullText = data.content;
        let currentIndex = 0;

        const streamInterval = setInterval(() => {
          if (currentIndex < fullText.length) {
            setStreamingContent(fullText.slice(0, currentIndex + 1));
            currentIndex++;
          } else {
            clearInterval(streamInterval);
            setMessages((prev) => [
              ...prev,
              { role: "assistant", content: fullText },
            ]);
            setStreamingContent("");
            setLoading(false);
          }
        }, 15); // 15ms per character for smooth streaming

        return () => clearInterval(streamInterval);
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, I encountered an error. Please try again.",
        },
      ]);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col relative">
      {/* Progressive blur overlays for legibility focus */}
      <div className="fixed top-0 left-0 right-0 h-[20vh] blur-overlay-top pointer-events-none z-10" />
      <div className="fixed bottom-0 left-0 right-0 h-[25vh] blur-overlay-bottom pointer-events-none z-10" />

      {/* Messages canvas - scrollable area */}
      <div
        ref={messagesContainerRef}
        className="flex-1 overflow-y-auto px-4 md:px-8 lg:px-16"
      >
        {/* Spacer to push first message below blur zone and center it initially */}
        <div className={`max-w-3xl mx-auto space-y-8 ${
          messages.length <= 1 && !streamingContent ? 'pt-[35vh]' : 'pt-[25vh]'
        } pb-48`}>
          {/* Bio streaming on load */}
          {bioStreaming && streamingContent && (
            <ChatMessage
              role="assistant"
              content={streamingContent}
              index={0}
              isStreaming={true}
            />
          )}
          {/* Regular messages */}
          {messages.map((message, index) => (
            <ChatMessage
              key={index}
              role={message.role}
              content={message.content}
              index={index}
            />
          ))}
          {/* Loading indicator before streaming */}
          {loading && !streamingContent && (
            <div className="text-left">
              <div className="text-xs text-text-tertiary mb-2 font-mono tracking-wider uppercase">
                Aaryan
              </div>
              <div className="text-base md:text-lg leading-relaxed font-mono inline-block text-text-primary mr-auto max-w-[90%]">
                <span className="inline-block w-[2px] h-[1.2em] bg-accent-neutral animate-cursor-blink align-middle" />
              </div>
            </div>
          )}
          {/* Response streaming */}
          {!bioStreaming && streamingContent && (
            <ChatMessage
              role="assistant"
              content={streamingContent}
              index={messages.length}
              isStreaming={true}
            />
          )}
        </div>
      </div>

      {/* Footer timestamp - terminal vibe */}
      <div className="fixed bottom-3 right-4 md:right-8 text-xs text-text-tertiary font-mono opacity-40 pointer-events-none z-20">
        {new Date().toLocaleString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })}
      </div>

      {/* Floating input at bottom */}
      <ChatInput
        value={input}
        onChange={setInput}
        onSend={sendMessage}
        disabled={bioStreaming}
        onCollapse={() => scrollToBottom()}
      />
    </div>
  );
}
