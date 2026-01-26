# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal developer portfolio site for Aaryan Dave, built with Next.js 13 (App Router), TypeScript, and Tailwind CSS. Features a RAG-powered chatbot that answers questions about Aaryan using Pinecone vector database and OpenAI embeddings.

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

### Content Management with Contentlayer

The site uses Contentlayer to transform MDX files into type-safe content:

- **Content sources**: `content/projects/*.mdx` and `content/documents/*.txt`
- **Generated types**: Auto-generated in `.contentlayer/generated` (imported as `contentlayer/generated`)
- **Document types**:
  - `Project`: Portfolio projects with metadata (title, description, date, url, repository, published flag)
  - `Page`: Static pages
- **MDX processing**: Configured in `contentlayer.config.js` with rehype-pretty-code (github-dark theme), rehype-slug, and rehype-autolink-headings

### RAG Chatbot Architecture

The homepage features an AI chatbot that answers questions about Aaryan using RAG (Retrieval-Augmented Generation):

1. **Data ingestion** (`scripts/upsertEmbeddings.ts`):
   - Reads `.txt` files from `content/documents/` (personal info split into sections)
   - Generates embeddings using OpenAI's `text-embedding-ada-002`
   - Upserts to Pinecone index `dev-site-rag`
   - Run with: `tsx scripts/upsertEmbeddings.ts`

2. **Query flow** (`pages/api/chat.ts`):
   - User message → OpenAI embedding
   - Semantic search in Pinecone (top 15 matches)
   - Retrieved context injected into GPT-4o-mini system prompt
   - Conversational response with full chat history

3. **Client component** (`app/components/chat.tsx`):
   - Client-side chat UI with message history
   - Calls `/api/chat` endpoint
   - Auto-scrolls to latest messages

### Project Structure

- **App directory** (`app/`): Next.js 13 App Router pages and layouts
  - `page.tsx`: Homepage with hero, navigation, and chat component
  - `projects/`: Project listing and dynamic `[slug]` routes for individual projects
  - `resume/`: Resume page
  - `contact/`: Contact page
  - `components/`: Reusable React components (nav, card, particles, analytics, mdx, chat)

- **Pages API** (`pages/api/`): API routes (Next.js 12-style for API routes)
  - `chat.ts`: RAG chatbot endpoint
  - `incr.ts`: Page view counter (uses Upstash Redis)

- **Utilities** (`util/`):
  - `pineconeClient.ts`: Pinecone client singleton
  - `mouse.ts`: Mouse tracking utility

- **Configuration**:
  - TypeScript paths: `@/*` maps to root
  - Contentlayer generates types at `.contentlayer/generated`

### Styling

- **Tailwind CSS**: Utility-first styling with custom animations
- **Custom animations**: fade-in, fade-left, fade-right, title, oscillate (see `tailwind.config.js`)
- **Fonts**: Inter (sans), CalSans (display heading font)
- **Debug**: `tailwindcss-debug-screens` shows breakpoint indicator in dev mode

### External Services

Required environment variables (add to `.env` or `.env.local`):

```bash
OPENAI_API_KEY=        # For embeddings and chat completion
PINECONE_API_KEY=      # For vector database
UPSTASH_REDIS_REST_URL=     # For page view tracking
UPSTASH_REDIS_REST_TOKEN=   # For page view tracking
```

### Page View Tracking

Projects use Upstash Redis to track and display view counts:
- Views stored with key pattern: `pageviews:projects:{slug}`
- Incremented via `pages/api/incr.ts`
- Displayed with `<Eye>` icon on project cards
- Page revalidation: 60 seconds

### MDX Rendering

MDX components are configured via `mdx-components.tsx` with custom styling for headings, links, code blocks, etc. Projects can use MDX features like syntax highlighting, autolinked headings, and GitHub Flavored Markdown.

## Key Development Patterns

- **Server Components by default**: Most components are React Server Components unless marked with `"use client"`
- **Client components**: Used for interactivity (chat, animations, particles)
- **Content queries**: Import `allProjects` from `contentlayer/generated` to access all project data
- **Dynamic routes**: Project detail pages use `[slug]` directory with `page.tsx`
- **Redis integration**: Use `Redis.fromEnv()` from `@upstash/redis` (requires env vars)
