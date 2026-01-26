# Portfolio Redesign Interview

## Instructions
Please answer these questions in as much detail as you'd like. For multiple choice questions, you can select one option or write your own. For open-ended questions, feel free to write as much or as little as needed. The more detail you provide, the better I can understand your vision.

---

## Part 1: Core Experience & Vision

### 1.1 Chatbot-Centric Experience

**When you envision the chatbot as the "central focus" of the site, which approach resonates most with you?**

- [ ] **A) Chatbot as Primary Interface**
  - The chatbot interface occupies 60-80% of the viewport
  - Navigation, projects, and content are accessed primarily through conversational commands
  - Traditional navigation exists but is secondary/minimal
  - Think: Claude Code CLI experience translated to web, where chat is the main interaction model

- [ ] **B) Chatbot as Content Hub**
  - Chatbot is prominently featured (40-50% of viewport) but shares space equally with visual content
  - Chat can surface projects, resume details, and contact info conversationally
  - Traditional UI elements complement the chat experience
  - Think: Apple's clean layouts but with an AI assistant integrated throughout

- [ ] **C) Hybrid Command Palette**
  - Chatbot appears as an expandable/collapsible command palette (similar to Spotlight or Raycast)
  - Can be summoned with keyboard shortcut, starts minimized
  - When active, it takes over the interface, when dismissed, shows traditional portfolio content
  - Think: Best of both worlds - chat when needed, visual portfolio when browsing

- [ ] **D) Other (describe):**

**YOUR ANSWER:**
A. The chatbot should be basically the only interface that people interact with. We no longer need a navtab, or anything like that. This will be a non-traditional portfolio site. The chat interface is the only way to find out information. This makes it clean, minimal, and again, Apple-like. That's the focus. Think like sdsa.ai , the /dev/agents site.

### 1.2 First Impression

**What should someone feel/think within the first 3 seconds of landing on your site?**

(Consider: curiosity, professionalism, innovation, approachability, technical excellence, creativity, etc.)

**YOUR ANSWER:**
Curiosity and innovation. The site should immediately convey a sense of cutting-edge technology and invite users to explore its unique approach. Creativity can also be there, but should be more on the design side of "beautiful". For design, I like the design of Henrik's app sites, Alcove (https://tryalcove.com/) and Klack (https://tryklack.com/). The minimal, beautiful, soft interface is gorgeous, and the emphasis on the product demo directly in the browser is great.

### 1.3 Site Purpose Hierarchy

**Rank these goals in order of importance (1 = most important):**

- [ ] Showcase technical skills and projects
- [ ] Demonstrate design sensibility and taste
- [ ] Enable meaningful conversation about who you are
- [ ] Provide quick access to resume/contact
- [ ] Impress potential employers/collaborators
- [ ] Express personality and values

**YOUR RANKING:**
1. Enable meaningful conversation about who you are
2. Demonstrate design sensibility and taste
3. Express personality and values
4. Showcase technical skills and projects
5. Impress potential employers/collaborators

Don't really need traditional resume and contact now, we can provide that through chat.

---

## Part 2: Visual Design & Aesthetics

### 2.1 Apple Design Philosophy

**You mentioned loving Apple's elegant design. Which aspects of Apple's design language resonate most? (Select all that apply)**

- [ ] Generous whitespace (or in dark mode, "blackspace")
- [ ] Typography-forward layouts
- [ ] Subtle, meaningful animations
- [ ] Precise alignment and grid systems
- [ ] Frosted glass / translucency effects
- [ ] Minimalist color palettes
- [ ] Product photography / large visuals
- [ ] Smooth, physics-based interactions
- [ ] Other:

**YOUR SELECTIONS & NOTES:**
- Generous whitespace - love the breathing room
- Typography-forward layouts - clean and readable
- Subtle, meaningful animations - adds polish without distraction
- Precise alignment and grid systems - makes everything feel intentional
- Minimalist color palettes - keeps focus on content
- Smooth, physics-based interactions - delightful to use

I love fun, playful but meaningful animations that add to the experience without being distracting. One example of this is Claude Code's previous ultrathink animation, with the rainbow highlight floating across the characters. Apple's fluid dynamic islands animations are also a great example of smooth, physics-based interactions. Not a big fan of liquid glass, so let's stay away from that.

### 2.2 Dark Mode Palette

**For the dark mode color scheme, what mood are you going for?**

- [ ] **A) Deep Space** - True blacks (#000000) with subtle grays, high contrast, feels infinite
- [ ] **B) Midnight Professional** - Dark grays (#0a0a0a - #1a1a1a), softer on eyes, corporate-modern
- [ ] **C) Warm Dark** - Dark browns/charcoals with warm undertones, inviting and sophisticated
- [ ] **D) Blue-Tinted Dark** - Dark slate blues, tech-forward, reminiscent of code editors
- [ ] **E) Other (describe):**

**YOUR ANSWER:**
C. Like I mentioned above, I love Alcove and Klack's soft, warm palettes. However, I would like to have the site in dark mode.

### 2.3 Accent Colors

**What accent color(s) should be used for interactive elements, highlights, and the chatbot?**

- [ ] **A) Apple Blue** (#007AFF) - Familiar, trustworthy, professional
- [ ] **B) Green/Teal** - Fresh, innovative, growth-oriented
- [ ] **C) Purple/Violet** - Creative, unique, AI/tech-forward
- [ ] **D) Amber/Orange** - Warm, energetic, approachable
- [ ] **E) Monochrome** - Pure white/gray, ultra-minimal
- [ ] **F) Multiple colors** (describe context):
- [ ] **G) Other:**

**YOUR ANSWER:**
Apple blue would look super cool! Besides that, we can stick with monochrome/soft warm colors for the rest of the site, like tan, beige, light brown, etc. Keep it neutral.

### 2.4 Typography

**What typographic style feels right for your brand?**

- [ ] **A) System Fonts** - SF Pro (Apple), Inter, or system-ui for maximum performance and familiarity
- [ ] **B) Geometric Sans** - Clean, modern, technical (e.g., Archivo, Space Grotesk, DM Sans)
- [ ] **C) Humanist Sans** - Friendly, approachable, balanced (e.g., Inter, Open Sans, Source Sans)
- [ ] **D) Monospace-Influenced** - Code-inspired, technical, TUI aesthetic (e.g., JetBrains Mono, Berkeley Mono, Commit Mono)
- [ ] **E) Mixed System** - Different fonts for headings vs body vs code
- [ ] **F) Other:**

**YOUR ANSWER:**
Whatever makes the most sense, I guess. Humanist Sans sounds good, but System fonts or monospace-influenced could also work well given the TUI/chatbot focus. Maybe a mix or whatever you think fits best.

### 2.5 Animation & Motion

**How much motion/animation should the site have?**

- [ ] **A) Minimal & Purposeful** - Only animate state changes and interactions that benefit from motion
- [ ] **B) Subtle Throughout** - Gentle animations everywhere but never distracting (Apple-like)
- [ ] **C) Bold Statements** - Eye-catching animations for hero sections, transitions between views
- [ ] **D) TUI-Inspired** - Text-based animations, terminal-like typing effects, ASCII transitions
- [ ] **E) Other:**

**YOUR ANSWER:**
I think subtle throughout would be best. We want to keep it elegant and polished, but not distracting. The focus should be on the content and chatbot experience.

**Should the site respect `prefers-reduced-motion`?**
- [ ] Yes, absolutely
- [ ] Yes, but keep some subtle effects
- [ ] No

**YOUR ANSWER:**
This won't be high traffic, so we can probably skip this. But if it's easy to implement, support it but keep some subtle effects.

---

## Part 3: User Experience & Navigation

### 3.1 Navigation Structure

**How should users navigate to different sections (Projects, Resume, Contact)?**

- [ ] **A) Conversational Only** - Ask the chatbot ("show me your projects", "what's your resume like")
- [ ] **B) Minimal Top Nav** - Small, persistent navigation bar (Apple.com style)
- [ ] **C) Side Rail** - Vertical navigation (code editor-inspired)
- [ ] **D) Command Palette** - Keyboard shortcuts (⌘K style)
- [ ] **E) Hybrid** - Multiple methods (describe):

**YOUR ANSWER:**
A. Conversational only. The chatbot is the only way to navigate the site. This keeps it minimal and clean, and emphasizes the chat experience. Everything should be shown in chat only.

### 3.2 Chat Interaction Model

**When someone asks the chatbot a question, how should it respond?**

- [ ] **A) Pure Text** - Conversational responses only, like ChatGPT
- [ ] **B) Text + Inline UI** - Can inject project cards, resume sections, contact forms directly into the chat
- [ ] **C) Text + Page Navigation** - Responds conversationally but can also navigate to relevant pages
- [ ] **D) TUI Commands** - Responds with command-like syntax and can execute actions
- [ ] **E) Other:**

**YOUR ANSWER:**
A and D? . Pure text responses, but with TUI/command-like syntax. For example, when showing projects, it could format them like a terminal output, with project names, descriptions, and links in a structured way. This keeps the TUI aesthetic while still being conversational. TUI should inspire the text structure, but the visuals should still be clean and modern.

### 3.3 Chat Personality

**How should the chatbot "sound" when answering questions about you?**

(Describe the tone, voice, personality - e.g., professional but warm, technical and precise, playful and casual, thoughtful and introspective, etc.)

**YOUR ANSWER:**
I want something unique. It should SOUND like me, a 21-year old new grad tech professional. It should be professional but warm, technical and precise when needed, but also playful and casual at times. It should reflect my personality - curious, innovative, and approachable. The chatbot should be able to adapt its tone based on the context of the conversation, being more formal for professional inquiries and more relaxed for casual questions.

### 3.4 Mobile Experience

**The site will be viewed on mobile devices. Should the mobile experience:**

- [ ] **A) Chat-First Mobile** - On mobile, chat is the primary interface (full screen)
- [ ] **B) Responsive Traditional** - Mobile shows more traditional portfolio layout, chat is secondary
- [ ] **C) Adaptive Hybrid** - Smart adaptation based on context (chat on homepage, traditional on project pages)
- [ ] **D) Consistent Across Devices** - Same experience scaled down
- [ ] **E) Other:**

**YOUR ANSWER:**
Whatever makes the most sense. I think chat-first mobile could work well, but we want to ensure usability and readability on smaller screens. Maybe a consistent experience across devices, but optimized for mobile with larger touch targets and simplified layouts.

---

## Part 4: Content Strategy

### 4.1 Projects Showcase

**How should your projects be displayed?**

- [ ] **A) Chat-Surfaced** - Projects discovered through conversation, shown inline in chat
- [ ] **B) Visual Gallery** - Traditional grid/list view with cards, filterable/sortable
- [ ] **C) Featured + Archive** - Highlight 2-3 key projects prominently, others accessible via chat/list
- [ ] **D) Interactive Exploration** - Projects visualized in creative ways (timeline, graph, etc.)
- [ ] **E) Other:**

**YOUR ANSWER:**
A. Chat-surfaced. Projects should be discovered through conversation with the chatbot. The chatbot can provide summaries, links, and details about each project in a structured format within the chat interface. This keeps the focus on the chat experience and allows for a more personalized exploration of my work. Part of this process will also be to HEAVILY curate which projects get shown, focusing on quality over quantity. We will also need to thoroughly rewrite project descriptions to be more engaging and informative.

### 4.2 Project Detail Views

**When viewing an individual project, what's most important to show?**

Rank these in order (1 = most important):
- [ ] Problem statement & impact
- [ ] Technical implementation details
- [ ] Visual screenshots/demos
- [ ] Your role & contributions
- [ ] Technologies used
- [ ] Code samples
- [ ] Live demo/repository links
- [ ] Reflections & learnings

**YOUR RANKING:**
1. Problem statement & impact
2. technical implementation details
3. Your role & contributions

Since I'm already at Apple, code samples and live demo/repo links are less important. We want to focus on the impact and technical depth of the projects. The rest can be ignored.

### 4.3 Resume/CV Access

**How should your professional experience be accessible?**

- [ ] **A) Conversational Resume** - Ask the chatbot about experience, it surfaces relevant info
- [ ] **B) Dedicated Page** - Traditional resume page with clean layout
- [ ] **C) Downloadable PDF** - Link to download PDF, minimal web view
- [ ] **D) Interactive Timeline** - Visual, interactive representation of career
- [ ] **E) Hybrid** (describe):

**YOUR ANSWER:**
A. Conversational resume. Users can ask the chatbot about my professional experience, and it can provide relevant information in a structured format. This keeps the focus on the chat experience and allows for a more personalized exploration of my career.

### 4.4 About/Bio Content

**Beyond the chatbot, should there be a traditional "About" section?**

- [ ] Yes, a dedicated page/section
- [ ] No, the chatbot handles all bio questions
- [ ] A brief intro paragraph, chatbot for deeper questions
- [ ] Other:

**YOUR ANSWER:**
- A brief intro paragraph, chatbot for deeper questions. A short, well-crafted introduction within the chat sets the tone and context for visitors. The chatbot can then handle more detailed questions about my background, values, and interests.

**If yes, what should it emphasize?**
(Your values, technical journey, current focus at Apple, side projects, personal interests, etc.)

**YOUR ANSWER:**
First, my current role at Apple and what I do there. Then, my technical journey - how I got into software engineering, key experiences that shaped me, and my growth as a developer. Finally, a bit about my personal interests and values, to give a well-rounded picture of who I am beyond just my professional life. Shouldn't be more than 3 lines though.

---

## Part 5: Technical Preferences

### 5.1 Performance Priorities

**Rank these technical priorities (1 = most important):**

- [ ] Instant page loads (< 1s)
- [ ] Smooth 60fps animations
- [ ] Lighthouse 100 scores
- [ ] Offline functionality
- [ ] Minimal JavaScript bundle
- [ ] Accessibility (WCAG AAA)

**YOUR RANKING:**
None of this matters. The design and chat experience are the only things that matter.

### 5.2 Chat Capabilities

**Beyond answering questions about you, should the chatbot be able to:**

- [ ] Search/filter projects
- [ ] Schedule meetings/contact you
- [ ] Provide code samples/technical details
- [ ] Share opinions on tech topics
- [ ] Navigate the site
- [ ] Other:

**YOUR SELECTIONS:**
No other capabilities needed. Just answer questions about me, my projects, and my life.

### 5.3 Easter Eggs & Delights

**Should the site include hidden features or delightful surprises?**

- [ ] Yes, subtle ones (describe ideas):
- [ ] Yes, obvious ones (describe ideas):
- [ ] No, keep it professional
- [ ] Undecided

**YOUR ANSWER:**
Subtle ones could be fun. Maybe some hidden commands or responses in the chatbot that reveal fun facts about me, or playful animations when certain keywords are used. Nothing too flashy, just little touches that show personality and make the experience more engaging. Let me know your ideas! Would be cool to tailor them to me specifically. Like I mentioned above, the ultrathink rainbow highlight animation was super fun. Small touches like that would be great.

---

## Part 6: Inspiration & References

### 6.1 Design Inspiration

**Are there any websites, apps, or interfaces that inspire the aesthetic you're going for?**

(List URLs, app names, or describe interfaces - even if they're not portfolios)

**YOUR ANSWER:**
Neumorphism was something I was super into a while ago. In general, the soft colors and backgrounds, tactile buttons, and subtle shadows create a unique, inviting look. I also love the iOS animations and transitions - they feel so smooth and natural. The dynamic island animations on iPhone 14 Pro are a great example of this. 
Like I mentioned above, Alcove (https://tryalcove.com/) and Klack (https://tryklack.com/) have gorgeous, minimal, soft designs that I love. The focus on the product demo directly in the browser is great. The hover animations are also super smooth and delightful.
I also mentioned sdsa.ai and /dev/agents above as good examples of chat-focused experiences.
Another great example of the design principles I like is Arc Browser. Their design is super clean, modern, and elegant. The use of whitespace, typography, and subtle animations really resonates with me.

### 6.2 Terminal/TUI Inspiration

**You mentioned liking Claude Code's TUI. What specific aspects of terminal UIs appeal to you?**

- [ ] Monospace typography
- [ ] Command-based interaction
- [ ] Text-first information density
- [ ] Dark backgrounds with colorful syntax
- [ ] Keyboard-first navigation
- [ ] Minimalist aesthetics
- [ ] Progressive disclosure (showing info as needed)
- [ ] ASCII art / text-based graphics
- [ ] Other:

**YOUR SELECTIONS & NOTES:**
- Command-based interaction - I love the idea of interacting with the site through commands, like a terminal. It feels powerful and efficient.
- Text-first information density - Terminals are great at packing a lot of information into a small space. I like the idea of presenting my projects and experience in a concise, text-based format.
- Minimalist aesthetics - Terminals have a clean, no-nonsense look that I appreciate. It aligns well with my preference for elegant, understated design.
- Progressive disclosure - I like the idea of revealing information as needed, rather than overwhelming users with everything at once.

### 6.3 Portfolio Anti-Patterns

**What portfolio site patterns do you *dislike* or want to avoid?**

(e.g., too flashy, too minimal, auto-playing videos, long scroll jacking, generic templates, etc.)

**YOUR ANSWER:**
- Too flashy - I want to avoid anything that feels over-the-top or distracting. The focus should be on the content and chat experience, not flashy animations or effects.
- Generic templates - I want my portfolio to feel unique and personal, not like a cookie-cutter template that anyone could use.
- Generic "About Me" sections - I want to avoid generic, boilerplate content that doesn't really say anything meaningful about me. The chatbot should provide a more personalized and engaging way to learn about me.
- Bright, harsh color schemes - I prefer softer, more inviting colors that are easy on the eyes. Something that screams "Apple" in its elegance and subtlety.

---

## Part 7: Content & Information

### 7.1 Current Work at Apple

**How much detail should be shared about your current role at Apple?**

- [ ] **A) General Overview** - Team focus (agentic SDLC, supply chain platforms) without specifics
- [ ] **B) Detailed But Public** - Share what you're comfortable being public
- [ ] **C) Minimal Mention** - Just company name and general area
- [ ] **D) Other:**

**YOUR ANSWER:**
C. Minimal mention. Just company name and general area. No specifics about projects or technologies used. This is literally all I have on my LinkedIn description for my role: Agentic SDLC, Platform Eng

**What aspects of your Apple work best represent your interests/expertise?**

**YOUR ANSWER:**
Agentic coding and SDLC focus (I'm a Claude Code power user), building out ML-enabled platforms for next-gen supply chain systems. Emphasize my interest in AI/ML and how I'm applying it to real-world problems at scale. Don't need to go into specifics, just the general idea.

### 7.2 Personal Branding

**Complete this sentence: "I want visitors to remember me as..."**

**YOUR ANSWER:**
A curious, innovative, and approachable software engineer who is passionate about leveraging AI/ML to solve complex problems. Someone who values elegant design and cutting-edge technology, and who is always eager to learn and grow in the ever-evolving tech landscape.

### 7.3 Call to Action

**What's the primary action you want visitors to take?**

- [ ] Contact/email me
- [ ] View my projects
- [ ] Chat with the AI to learn about me
- [ ] Download my resume
- [ ] Connect on LinkedIn/GitHub
- [ ] Other:

**YOUR ANSWER:**
Chat with the AI to learn about me. The chatbot is the centerpiece of the site, so I want visitors to engage with it to discover my projects, experience, and personality. This creates a more interactive and memorable experience compared to traditional portfolio sites.

---

## Part 8: Open-Ended Vision

### 8.1 The Dream Experience

**Describe your ideal visitor journey. Someone lands on your site - what happens next? Walk me through the experience you envision.**

(Be as detailed as you'd like - describe what they see, how they interact, what they discover, how they feel)

**YOUR ANSWER:**
- They land on a clean, minimal homepage with a warm dark theme and generous whitespace. The chatbot interface is front and center, inviting them to start a conversation. A short bio paragraph appears in the chat, introducing me and setting the tone.
- The visitor types a question, like "Tell me about your projects." The chatbot responds with a clean, minimal list of my key projects, formatted like terminal output. Each project includes a brief description and my role.
- The visitor can ask follow-up questions about specific projects, and the chatbot provides more detailed information, including technical implementation details and impact.
- As they explore, the chatbot maintains a warm, approachable tone, adapting its responses based on the context of the conversation.
- As the user asks more questions, they discover not only my professional experience but also my personal interests and values, all conveyed through the chatbot.
- With certain questions, they even notice subtle animations and delightful touches that enhance the experience without distracting from the content.
- By the end of their visit, the user feels like they've had a meaningful conversation with me, gaining a deep understanding of who I am as a software engineer and person. They leave feeling curious, impressed, and eager to connect further. They appreciate the comfort and professionalism of the site, while also enjoying the innovative chat-centric experience.

### 8.2 Unique Elements

**What should make this portfolio site distinctly "yours" vs. any other software engineer's site?**

**YOUR ANSWER:**
The chat-centric experience is the key differentiator. By making the chatbot the primary interface, it creates a unique and engaging way for visitors to learn about me. The TUI-inspired formatting and command-like interactions add a personal touch that reflects my technical background and interests. The subtle animations and elegant design further enhance the experience, making it feel polished and professional while still being approachable. Overall, the site should feel like a conversation with me, rather than just a static collection of information.

Now that I think about it, we can make it Claude Code skills-inspired, where /projects or /resume commands can be used to surface specific info. This would make it feel more like a real terminal/chat experience, and less like a traditional chatbot. We can also include little hints or tips in the chat interface to nudge users to try certain commands or explore specific topics. I love the typewriter effect for text appearing in the chat, so that would feel cool if we could cycle common commands through that area when idle.

### 8.3 Context About Chat Data

**Looking at your existing chat documents (personality_values.txt, professional_experience.txt, etc.), should the chatbot:**

- [ ] Stick closely to these documents
- [ ] Use them as a foundation but be more conversational/casual
- [ ] Be updated with more personal anecdotes and stories
- [ ] Be more technical and detailed
- [ ] Other:

**YOUR ANSWER:**
- These are SEVERELY out of date. We need to completely rewrite all of these documents to be more engaging, detailed, and reflective of my current skills and experiences. The chatbot should use them as a foundation but be more conversational and casual, while also incorporating more personal anecdotes and stories to make the experience more relatable and memorable. This was a very rough draft when I first created it, and now that I'm at Apple and have more experience, we need to overhaul the content to better reflect who I am today. We can go SUPER in-depth on my personal, academic, and professional life to really get a full picture of me.

**Are there topics the chatbot should avoid or handle carefully?**

**YOUR ANSWER:**
Not really. I won't provide too much info on my work at Apple, but other than that, as long as its not hallucinating, we're good.

---

## Part 9: Constraints & Considerations

### 9.1 Timeline & Scope

**This is a comprehensive redesign. Are you thinking:**

- [ ] Complete overhaul - everything changes
- [ ] Evolutionary - keep some current elements, reimagine others
- [ ] Phased approach - start with core experience, iterate
- [ ] Other:

**YOUR ANSWER:**
Complete overhaul - everything changes. This is a ground-up redesign to create a truly unique and engaging portfolio experience that reflects my current skills, experiences, and personality. We will be rethinking every aspect of the site, from the visual design to the content strategy to the user experience. The goal is to create something that stands out and truly represents who I am as a software engineer and person.

### 9.2 Technical Constraints

**Are there any technical constraints or requirements?**

(e.g., must keep Next.js, must maintain RAG system, SEO requirements, etc.)

**YOUR ANSWER:**
Nah

### 9.3 Final Thoughts

**Anything else you want to share about your vision for this redesign?**

**YOUR ANSWER:**
Not much else. Give me a good approximation of the total API cost for buildling out all the features, so I can load balance it with my budget. Other than that, I'm excited to see what you come up with!

---

## Submission

Once you've completed this interview, save the file and let me know. I'll review your answers and begin creating a detailed design document for your approval.
