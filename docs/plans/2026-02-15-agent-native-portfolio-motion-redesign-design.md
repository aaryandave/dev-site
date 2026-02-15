# Agent-Native Portfolio Motion Redesign (Design)

Date: 2026-02-15  
Status: Approved

## 1. Objective

Refactor the current agent-native portfolio UI to feel more Apple-like, fluid, and alive while preserving the core concept: chat-first interaction as the primary experience.

Design constraints:
- Dark-first visual system
- Dynamic Island-inspired interaction model
- Ultra-minimal supporting content
- Native-feeling iOS/macOS motion language

## 2. Product Direction

### Chosen Approach

Island Chat + Minimal Glance Rail (recommended and approved).

Why:
- Keeps chat as the unmistakable hero
- Solves information discoverability concerns for first-time visitors
- Preserves brand alignment with agentic apps and agentic development workflows

### High-Level UX

- Chat remains primary at all times.
- A minimal 3-item glance layer provides immediate orientation without requiring prompts.
- Interface morphs between calm idle and active conversation states.

## 3. Architecture

### Core Layout

- Dynamic Island Core: central morphing container for intro, input, and conversation.
- Minimal Glance Layer: three ultra-minimal pinned items around the island.
- Ambient Motion Field: subtle depth and light drift for continuous liveliness.
- Single-screen first impression: no heavy above/below fold sections on load.

### State Model

- `idle`: compact island, glance layer visible
- `intent`: hover/focus/keypress expands island subtly
- `conversation`: chat dominates, glance layer attenuates
- `rest`: returns to calm idle signature after inactivity
- `error`: integrated fallback state within island

## 4. Component Design

### `IslandShell`

- Primary UI wrapper replacing the current floating-input + loose-canvas composition.
- Owns shape morphing, blur, elevation, and size changes by state.
- Desktop: centered with generous whitespace.
- Mobile: lower-middle anchor with safe-area-aware expansion.

### `ChatStream`

- Preserves streaming-first behavior and existing API flow.
- Refines text hierarchy:
  - assistant: highest legibility contrast
  - user: slightly reduced contrast
  - labels: context-aware and quieter
- Message insertion uses smooth position + opacity + blur-to-sharp choreography.

### `CommandInput`

- Command-like personality remains.
- Micro-interactions:
  - magnetic send button pull
  - soft submit ripple
  - focus-linked caret and placeholder transitions
- Expansion uses spring behavior rather than linear timing.

### `GlanceTrio`

- Exactly three pinned items, visible in idle and attenuated in active conversation.
- Each item maps directly to prompt injection:
  - `/projects`
  - `/systems`
  - `/contact`
- Treated as satellites of the island, not standalone card sections.

### `AmbientLayer`

- Clean dynamic depth effects:
  - low-contrast gradient field
  - very subtle highlight drift
  - optional low-opacity grain
- Avoid decorative clutter.

## 5. Motion System

### Principles

- Springs for shape and layout shifts.
- Ease-based opacity/blur transitions.
- Velocity-aware interaction amplitude across hover, focus, and press.
- Fluid, restrained, and physically plausible movement.

### Timing Tokens

- `--motion-fast: 140ms` (tap/hover feedback)
- `--motion-base: 260ms` (component transitions)
- `--motion-slow: 480ms` (ambient/rest transitions)

### Easing Tokens

- `--ease-standard: cubic-bezier(0.25, 0.1, 0.25, 1)`
- `--ease-swift-out: cubic-bezier(0.16, 1, 0.3, 1)`
- Spring preset for island morphs: medium stiffness, low overshoot, quick settle

### Key Micro-Interactions

- Focus inflate: island subtly increases volume and border luminance on input focus.
- Press compression: send control compresses and releases with spring settle.
- Stream reveal: assistant text transitions from soft blur to crisp.
- Glance hover: tiny magnetic translation, no exaggerated scaling.

## 6. Data Flow and Error Handling

### Data Flow

- Preserve current chat API contract (`messages[] -> response`).
- Add client-side UI state machine:
  - `idle`, `intent`, `sending`, `streaming`, `restoring`, `error`
- Glance actions inject predefined prompts into the same chat pipeline.
- No backend behavior rewrite; scope is interaction and presentation architecture.

### Error Handling

- Failures render inline assistant-style fallback within island.
- Streaming stall shows retry/resume quick action.
- Duplicate sends blocked while pending.
- Draft recovery preserved for transient failures.
- Reduced-motion users retain complete state clarity without animated dependencies.

## 7. Testing and Validation

### Automated

- Unit tests for state transitions:
  - `sending -> streaming -> rest`
  - error branches and recovery
- Component tests:
  - island morph triggers
  - glance prompt injection
  - input/send disable and enable behavior
- E2E tests:
  - first-load intro and first conversation path
  - mobile focus/keyboard behavior
  - retry flow after API error

### Manual Quality Gates

- Desktop and mobile FPS checks during streaming.
- Long-task monitoring under active conversation.
- Reduced-motion audit for functional parity.

## 8. Non-Goals

- No shift away from chat-first IA.
- No broad content architecture rewrite.
- No heavy multi-section landing-page redesign.
- No gratuitous visual noise or animation density.

## 9. Success Criteria

- Chat remains the dominant affordance and primary interaction path.
- Visitors can identify key expertise and actions within 5-10 seconds without typing.
- Motion feels native-like (fluid and intentional), not ornamental.
- Experience remains performant and stable across desktop and modern mobile devices.
