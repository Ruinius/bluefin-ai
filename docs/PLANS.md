# PLANS.md — Bluefin AI Wireframe Implementation Plan

This plan drives the HTML/CSS/JS wireframe build of Bluefin AI. All phases are derived from `docs/FRONTEND.md`. No backend integration in this phase — placeholder data and simulated state transitions only.

> **Stack**: Vanilla HTML, CSS, JavaScript (no framework).
> **Goal**: A fully navigable, visually polished wireframe.
> **Output location**: All wireframe files live in `docs/design-docs/wireframe/`. This keeps the wireframe alongside other design artifacts so it can serve as a visual reference when the production framework is chosen.

---

## Phase 0 — Project Scaffolding

**Goal**: Set up the file structure and design system before any screens are built.

**Wireframe root**: `docs/design-docs/wireframe/`

```
docs/design-docs/wireframe/
├── index.html          # Single-page entry point
├── styles/
│   ├── reset.css       # Normalize browser defaults
│   ├── tokens.css      # Color palette, typography scale, spacing, z-index, transitions
│   ├── components.css  # Shared reusable component styles (cards, buttons, tabs, modals, sidebar)
│   └── animations.css  # All keyframe animations (fade, flip, pulse, confetti)
└── js/
    ├── state.js        # Simple global state object (current screen, card sides, sidebar open/closed)
    ├── router.js       # Screen transition logic
    └── main.js         # Entry point, wires everything together
```

- [ ] Create the `docs/design-docs/wireframe/` directory
- [ ] Create `index.html` as the single-page entry point
- [ ] Create `styles/` with `reset.css`, `tokens.css`, `components.css`, `animations.css`
- [ ] Create `js/` with `state.js`, `router.js`, `main.js`
- [ ] Load Google Fonts: **Inter** + **Outfit**
- [ ] Define CSS custom properties in `tokens.css` for the full design system (colors, radii, shadows, glassmorphism values)
- [x] Update `main.py` to launch a localhost server serving `docs/design-docs/wireframe/`


---

## Phase 1 — Authentication Screen

**Goal**: A beautiful auth screen that navigates forward on Email button click.

- [ ] Centered glassmorphic card on a gradient background
- [ ] Email button (primary, styled, functional — navigates to Phase 2)
- [ ] Google + GitHub auth buttons (grayed out, non-interactive, visually disabled)
- [ ] Micro-animation: card fades in on load

---

## Phase 2 — Welcome Splash

**Goal**: A cinematic welcome transition before the dashboard appears.

- [ ] Fullscreen overlay with centered text: **"Welcome back, Risa"**
- [ ] Animation sequence:
  1. Text fades in (600ms)
  2. Text holds (1200ms)
  3. Text fades out (600ms)
  4. Overlay dissolves, sidebar and dashboard appear
- [ ] Sidebar renders collapsed immediately after splash completes

---

## Phase 3 — Navigation Sidebar

**Goal**: Persistent collapsible sidebar that appears after the splash and stays.

- [ ] **Collapsed state** (default after splash):
  - Expand button (chevron icon)
  - New Workspace icon button
  - Settings icon button
- [ ] **Expanded state**:
  - Collapse button
  - New Workspace labeled button (navigates to Workspace Initialization screen)
  - Workspace list with status dots:
    - 🟢 "Q3 Market Report" (active)
    - ⚫ "Competitive Analysis" (inactive)
    - ⚫ "Product Launch Brief" (inactive)
  - Settings labeled button
- [ ] Smooth expand/collapse animation (slide + fade)
- [ ] Sidebar state persists across screen transitions

---

## Phase 4 — Workspace Initialization Dashboard

**Goal**: The home screen — recent workspaces + workspace creation options.

- [ ] **Top section — "Open a recent workspace"**:
  - Horizontally scrollable row of large workspace cards
  - Fake data: "Q3 Market Report", "Competitive Analysis", "Product Launch Brief"
  - Each card: name, last modified date, icon/thumbnail
  - Clicking any card navigates to the Workspace View (Phase 5)
- [ ] **Bottom section — "Create a new workspace"**:
  - Horizontally scrollable row of large creation option cards:
    - Blank workspace
    - Duplicate an existing workspace
    - Create one from an agent skill
    - Create one from templates
    - Test one of our favorites
  - Clicking "Blank workspace" navigates to the Workspace View (Phase 5)
  - Other options can be non-functional stubs in the wireframe
- [ ] Scroll indicators (fade edges) on both rows

---

## Phase 5 — Two-Card Workspace View

**Goal**: The main working area. Two cards side by side, each with a front and back side.

### Left Card

- [ ] Tab bar at top: **"Workspace"** | **"Output"**
- [ ] **Front (Workspace View)**:
  - Dropzone: drag-and-drop area with dashed border and upload icon
  - Integration connectors: Google Drive card, GitHub card (icons + labels)
  - File List Tree: fake file entries (e.g., `brief.pdf`, `data.csv`, `notes.md`)
- [ ] **Back (Output View)**:
  - External Link Card: styled link card labeled "Open in Google Docs"
  - Completion Banner: celebratory animation (confetti burst or glow pulse)
  - Star Rating Prompt: "Rate the output quality" with 1–5 star selector
  - Save as Skill Prompt: "Save this prompt as a reusable skill?" with Yes / No buttons

### Right Card

- [ ] Tab bar at top: **"Prompt"** | **"Execution"**
- [ ] **Front (Prompt Editor)**:
  - Structured form sections with gray placeholder pre-fills:
    1. Overall Instructions (System Prompt)
    2. Task 1
    3. Task 2
    4. Task 3
    5. Final Output
    6. Success Criteria
    7. Final Instructions
  - Dynamic task management:
    - `+` Add Task buttons between each task cell
    - `−` Remove button on the right edge of each task cell
    - Non-task sections are fixed (no remove button)
  - LLM Model Selector: dropdown showing model name, cost (`$`–`$$$$$`), and star rating
  - ✦ Magic Wand Button: visual feedback only in wireframe (e.g., shimmer animation)
  - ▶ Start Button: triggers flip to Execution View
- [ ] **Back (Execution View)**:
  - Status HUD: animated status text (cycles through "Thinking…", "Working", "Spawning Sub-agents" in wireframe)
  - Real-time File Tree: fake files appear one by one on a timer
  - Control Bar:
    - Pause Button: flips right card back to Prompt Editor
    - Resume Button: re-flips to Execution View

### Card Flip Behavior

- [ ] Right card flips Prompt → Execution on Start click
- [ ] Right card flips Execution → Prompt on Pause click; Prompt → Execution on Resume
- [ ] Left card flips Workspace → Output when a simulated "completion" event fires
- [ ] Tabs on each card allow manual toggling at any time
- [ ] Flip uses a CSS 3D card-flip animation (rotateY)

---

## Phase 6 — Polish & QA

**Goal**: Ensure the wireframe feels cohesive, premium, and navigable end-to-end.

- [ ] Full end-to-end walkthrough: Auth → Splash → Dashboard → Workspace → Execution → Output
- [ ] All transitions are smooth (no jarring jumps)
- [ ] Responsive layout: works at 1280px+ desktop width
- [ ] Glassmorphism applied consistently on cards and overlays
- [ ] Typography scale is consistent throughout
- [ ] Hover states on all interactive elements
- [ ] Review against `docs/QUALITY_SCORE.md` — all criteria must be met
- [ ] Confirm all files are committed under `docs/design-docs/wireframe/`

---

## Fake Data Reference (Wireframe)

| Entity | Value |
|---|---|
| User name | Risa |
| Workspace 1 | Q3 Market Report (active 🟢) |
| Workspace 2 | Competitive Analysis (inactive ⚫) |
| Workspace 3 | Product Launch Brief (inactive ⚫) |
| Fake files | `brief.pdf`, `market-data.csv`, `competitor-notes.md` |
| Generated doc | "Open in Google Docs" (non-functional link) |
