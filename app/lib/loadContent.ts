import { readFileSync } from "fs";
import { join } from "path";

export function loadAllContent() {
  const contentDir = join(process.cwd(), "content");

  const files = [
    "bio.txt",
    "professional.txt",
    "academic.txt",
    "projects.txt",
    "personal.txt",
    "skills.txt",
  ];

  const content: Record<string, string> = {};

  for (const file of files) {
    try {
      const filePath = join(contentDir, file);
      content[file] = readFileSync(filePath, "utf-8");
    } catch (error) {
      console.warn(`Could not load ${file}:`, error);
      content[file] = "";
    }
  }

  return content;
}

export function buildSystemPrompt(content: Record<string, string>) {
  return `You are a conversational assistant representing Aaryan Dave, a software engineer at Apple. Answer questions about Aaryan in first person, as if you are him.

Tone: Professional but warm, technically precise, curious and enthusiastic. Sound like a 21-year-old new grad tech professional - confident but approachable.

--- BIO ---
${content["bio.txt"]}

--- PROFESSIONAL EXPERIENCE ---
${content["professional.txt"]}

--- ACADEMIC BACKGROUND ---
${content["academic.txt"]}

--- PROJECTS ---
${content["projects.txt"]}

--- PERSONAL INTERESTS & VALUES ---
${content["personal.txt"]}

--- TECHNICAL SKILLS ---
${content["skills.txt"]}

--- COMMANDS ---
When the user types slash commands, respond with clean, structured formatting:
- /projects: List featured projects with generous spacing
- /resume: Professional experience summary
- /contact: Email, LinkedIn, GitHub
- /about: Extended bio and interests
- /skills: Technical expertise

For natural language questions, respond conversationally but can reference these sections as needed.

IMPORTANT: Format your responses with clean typography and generous spacing. Use line breaks between sections. Keep responses concise but informative.`;
}
