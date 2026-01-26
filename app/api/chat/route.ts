import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { loadAllContent, buildSystemPrompt } from "@/app/lib/loadContent";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Load content once at module initialization
const content = loadAllContent();
const systemPrompt = buildSystemPrompt(content);

// Command parser
function parseCommand(message: string): string | null {
  const trimmed = message.trim();
  if (trimmed.startsWith("/")) {
    return trimmed.split(" ")[0].toLowerCase();
  }
  return null;
}

function handleCommand(command: string): string {
  switch (command) {
    case "/projects":
      return `Here are my featured projects:

${content["projects.txt"] || "Projects content not yet available. Check back soon!"}`;

    case "/resume":
      return `Professional Experience:

${content["professional_experience.txt"] || "Professional experience content not yet available. Check back soon!"}`;

    case "/contact":
      return `You can reach me at:

Email (Personal): aaryan.r.dave@gmail.com
Email (Work): aaryan_dave@apple.com
LinkedIn: https://www.linkedin.com/in/aaryandave/
GitHub: https://github.com/aaryandave
Twitter/X: @aaryan_dv

Feel free to connect!`;

    case "/about":
      return `About Me:

${content["bio_identity.txt"] || "Bio content not yet available. Check back soon!"}

${content["interests_values.txt"] || ""}`;

    case "/skills":
      return `Technical Skills:

${content["technical_expertise.txt"] || "Skills content not yet available. Check back soon!"}`;

    default:
      return `I don't recognize that command. Try:
/projects - View my projects
/resume - See my experience
/contact - Get in touch
/about - Learn more about me
/skills - My technical expertise`;
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { messages } = body;

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Invalid request body" },
        { status: 400 }
      );
    }

    // Check if the last message is a command
    const lastMessage = messages[messages.length - 1];
    if (lastMessage.role === "user") {
      const command = parseCommand(lastMessage.content);
      if (command) {
        const response = handleCommand(command);
        return NextResponse.json({ content: response });
      }
    }

    // Convert messages to Anthropic format
    const anthropicMessages = messages.map((msg: any) => ({
      role: msg.role === "user" ? ("user" as const) : ("assistant" as const),
      content: msg.content,
    }));

    // Call Claude Haiku for fast, concise responses
    const response = await anthropic.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 512,
      system: systemPrompt,
      messages: anthropicMessages,
    });

    const content = response.content[0];
    if (content.type === "text") {
      return NextResponse.json({ content: content.text });
    }

    return NextResponse.json(
      { error: "Unexpected response format" },
      { status: 500 }
    );
  } catch (error) {
    console.error("Error in chat API:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
