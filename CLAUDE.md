# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal developer portfolio site for Aaryan Dave, built with Next.js 13 (App Router), TypeScript, and Tailwind CSS. Features a conversational AI chatbot powered by Claude that answers questions about Aaryan using content loaded from text files.

## Development Commands

```bash
# Development
pnpm dev              # Start Next.js dev server (localhost:3000)

# Build & Deploy
pnpm build            # Build for production
pnpm start            # Start production server

# Code Quality
pnpm fmt              # Format and lint with Rome (auto-fix enabled)
```

## Architecture

### Chatbot Architecture

The homepage features an AI chatbot that answers questions about Aaryan using Claude Haiku:

1. **Content loading** (`app/lib/loadContent.ts`):
   - Reads `.txt` files from `content/` directory (bio.txt, professional.txt, academic.txt, projects.txt, personal.txt, skills.txt)
   - Content is loaded once at module initialization for performance
   - `buildSystemPrompt()` constructs system prompt with strict boundaries to only answer questions about Aaryan

2. **Chat endpoint** (`app/api/chat/route.ts`):
   - Uses Claude Haiku (`claude-haiku-4-5-20251001`) for fast, concise responses
   - Supports slash commands: `/projects`, `/resume`, `/contact`, `/about`, `/skills`
   - Command responses directly return formatted content without calling Claude
   - Regular messages get full conversation history + system prompt sent to Claude API
   - Max 512 tokens for brevity

3. **Client component** (`app/components/Chat/index.tsx`):
   - Client-side chat UI with streaming effect (character-by-character)
   - Auto-streams bio message on page load with 300ms initial delay
   - Calls `/api/chat` endpoint for user messages
   - Auto-scrolls to latest messages with progressive blur overlays at top/bottom for focus

### Project Structure

- **App directory** (`app/`): Next.js 13 App Router
  - `page.tsx`: Homepage - renders Chat component only
  - `layout.tsx`: Root layout with metadata, dark mode, JetBrains Mono font
  - `components/Chat/`: Chat UI components (index, ChatMessage, ChatInput, BioBanner, EasterEggs, ChatContainer)
  - `lib/loadContent.ts`: Content loading and system prompt builder
  - `api/chat/route.ts`: Chat API endpoint

- **Content** (`content/`):
  - Root-level `.txt` files: Used for legacy content (bio, professional, academic, projects, personal, skills)
  - `documents/` subdirectory: New structured content files (bio_identity.txt, interests_values.txt, professional_experience.txt, projects.txt, technical_expertise.txt)
  - Content files are plain text with markdown-like formatting

### Styling & Design

- **Tailwind CSS**: Custom warm dark mode palette with monospace aesthetic
- **Colors**:
  - Background: `#1a1816` (deep warm charcoal)
  - Surface: `#242220` (chat container)
  - Text: `#f5f3f0` (soft off-white) with secondary/tertiary warm tones
  - Accent: Warm beige/tan for borders and highlights
- **Fonts**: JetBrains Mono as primary font (mono aesthetic throughout)
- **Custom animations**:
  - Message animations: `message-in`, `fade-in`, `slide-up`
  - Streaming: `typewriter`, `cursor-blink`
  - Easter eggs: `rainbow-sweep`, `shimmer`, `steam-train`
- **Debug**: `tailwindcss-debug-screens` shows breakpoint indicator in dev mode

### Environment Variables

Required environment variables (add to `.env` or `.env.local`):

```bash
ANTHROPIC_API_KEY=        # For Claude API access
```

### Configuration

- **TypeScript paths**:
  - `@/*` maps to project root
  - `contentlayer/generated` maps to `.contentlayer/generated` (legacy, may not be active)
- **Next.js**: Uses App Router with default config, supports standard page extensions (js, jsx, ts, tsx)

## Key Development Patterns

- **Server Components by default**: Most components are React Server Components unless marked with `"use client"`
- **Client components**: Used for chat interactivity (Chat, ChatInput, ChatMessage)
- **Content system**: Text files loaded at module initialization for performance, no runtime file reads during requests
- **Streaming effect**: Client-side character-by-character animation (15ms per character) creates typewriter effect
- **Progressive disclosure**: Blur overlays at top/bottom create focus on central conversation area
- **Slash commands**: Hardcoded command handling for instant responses without API calls

## Design Philosophy

- **Chat-first interface**: Entire homepage is a conversational chat interface
- **Monospace aesthetic**: JetBrains Mono throughout for terminal/code vibe
- **Warm dark mode**: Warm charcoals and beiges instead of cold grays
- **Minimal UI**: No navigation chrome, all content accessed through conversation
- **Performance**: Content pre-loaded, streaming effects are client-side animations only
