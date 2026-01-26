"use client";

import { ReactNode } from "react";

interface ChatContainerProps {
  children: ReactNode;
}

export default function ChatContainer({ children }: ChatContainerProps) {
  return (
    <div className="flex items-center justify-center min-h-screen w-full px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-[800px] h-[70vh] bg-surface border border-accent-border rounded-apple shadow-[0_4px_24px_rgba(0,0,0,0.3)] flex flex-col overflow-hidden animate-fade-in">
        {children}
      </div>
    </div>
  );
}
