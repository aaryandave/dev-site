"use client";

import { ReactNode } from "react";

interface ChatContainerProps {
  children: ReactNode;
}

export default function ChatContainer({ children }: ChatContainerProps) {
  return (
    <div className="flex items-center justify-center min-h-screen w-full px-0 md:px-6 lg:px-8">
      <div className="w-full md:max-w-[90vw] lg:max-w-[800px] h-screen md:h-[70vh] bg-surface border-0 md:border md:border-accent-border rounded-none md:rounded-apple shadow-none md:shadow-[0_4px_24px_rgba(0,0,0,0.3)] flex flex-col overflow-hidden animate-fade-in">
        {children}
      </div>
    </div>
  );
}
