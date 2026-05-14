# Frontend Specifications & Architecture

This document outlines the frontend specifications, screens, and components for the Bluefin AI wireframe. It is based on the user journey and all clarifications made during design review.

> **Wireframe Note**: This is a wireframe spec. No real backend integration. Use placeholder data where noted.

---

## Design Philosophy

The interface must feel premium, dynamic, and state-of-the-art.

- **Aesthetics**: Vibrant colors, curated palettes, dark mode support.
- **Typography**: Modern fonts (e.g., Inter, Outfit).
- **Interactions**: Smooth gradients, glassmorphism, and subtle micro-animations to indicate agent activity.

---

## Navigation Shell: Collapsible Sidebar

Appears **after** the welcome splash and persists on all subsequent screens.

### Collapsed State
- Expand button (chevron/arrow icon)
- New Workspace button (icon only)
- Settings button (icon only)

### Expanded State
- Collapse button
- New Workspace button (labeled; navigates to Workspace Initialization screen)
- Workspace list:
  - Each entry shows workspace name + a status dot
  - 🟢 Green dot = active / recently used
  - ⚫ Gray dot = inactive
  - *Wireframe*: Populate with 2–3 fake workspaces (e.g., "Q3 Market Report", "Competitive Analysis", "Product Launch Brief")
- Settings button (labeled)

---

## Screens

### 1. Authentication Screen

- **Purpose**: Allow users to log in or sign up.
- **Design**: Clean, centered card layout with a glassmorphic background effect.
- **Components**:
  - **Email Button**: Primary CTA. In the wireframe, clicking it skips the email/password form and navigates directly to the next screen.
  - **Social Auth Buttons**: Google, GitHub. *Wireframe: both grayed out and non-interactive.*

---

### 2. Workspace Initialization

- **Purpose**: Orient returning users and give them a launchpad.

#### Welcome Splash
- Fullscreen overlay with the text **"Welcome back, Risa"**
- Text fades in, holds briefly, then fades out
- Once the fade-out completes, the sidebar appears and the main dashboard loads

#### Dashboard Layout (Top / Bottom)

**Top Section — "Open a recent workspace"**
- Side-scrolling horizontal list of large workspace cards (similar to PowerPoint or Google Slides home screen)
- *Wireframe*: Populate with 2–3 fake workspaces matching the sidebar list (e.g., "Q3 Market Report", "Competitive Analysis", "Product Launch Brief")
- Each card shows: workspace name, last modified date, a thumbnail or icon

**Bottom Section — "Create a new workspace"**
- Side-scrolling horizontal list of large creation option cards
- Options:
  - Blank workspace
  - Duplicate an existing workspace
  - Create one from an agent skill
  - Create one from templates
  - Test one of our favorites

---

### 3. Workspace View (Two-Card Layout)

The main working area is a **two-card split layout** (left card + right card).  
Each card has a **front side** and a **back side**, toggled via tabs at the top of each card.

---

#### Left Card — Front: Workspace View (File Manager)

- **Purpose**: Manage source materials for the AI agent.
- **Tab Label**: "Workspace"
- **Components**:
  - **Dropzone**: Drag-and-drop area for local file uploads.
  - **Integration Connectors**: Cards or icons for Google Drive and GitHub to link external sources.
  - **File List Tree**: Shows uploaded and connected files in real-time.

#### Left Card — Back: Output View

- **Purpose**: Display the final product once the agent completes.
- **Tab Label**: "Output"
- **Components**:
  - **External Link Card**: Link to the generated Google Doc.
  - **Completion Banner**: Celebratory micro-animation on success (e.g., confetti or glow pulse).
  - **Rating Prompt**: At the bottom, ask the user to rate the quality of the output (e.g., 1–5 stars).
  - **Save as Skill Prompt**: Ask if the user wants to save this prompt + output as a reusable agent skill.

> **Flip Trigger**: The left card flips automatically from Workspace → Output when the final product sub-agent fires. The tab also allows manual toggling between the two views at any time.

---

#### Right Card — Front: Prompt Editor

- **Purpose**: Guide the user in creating structured, agent-friendly prompts.
- **Tab Label**: "Prompt"
- **Components**:

  **Structured Prompt Form**
  - Each section is a styled textarea with a gray placeholder pre-fill.
  - Default sections (in order):
    1. Overall Instructions (System Prompt)
    2. Task 1
    3. Task 2
    4. Task 3
    5. Final Output
    6. Success Criteria
    7. Final Instructions

  **Dynamic Task Management**
  - **`+` Add Task buttons**: Appear *between* task cells. Clicking inserts a new task cell immediately below.
  - **`−` Remove button**: Appears on the *right edge* of each task cell. Clicking removes that task.
  - Non-task sections (System Prompt, Final Output, Success Criteria, Final Instructions) are fixed and cannot be removed.

  **LLM Model Selector**
  - Dropdown or card selector. Displays model name, cost indicator, and user rating.

  | Model | Cost | User Rating |
  |---|---|---|
  | Claude Opus 4.7 | $$$$$ | ★★★★★ |
  | Claude Sonnet 4.6 | $$$$ | ★★★★ |
  | GPT-5.5 | $$$$$ | ★★★★★ |
  | GPT-5.3-Codex | $$$$ | ★★★★ |
  | Gemini 3.1 Pro | $$$$ | ★★★★ |
  | GLM-5.1 | $$$ | ★★★ |
  | Deepseek-4 | $$$ | ★★★ |
  | Kimi K2.6 | $$ | ★★ |
  | MiniMax M2.7 | $ | ★★ |

  **Action Buttons**
  - **✦ Magic Wand Button**: Triggers LLM optimization of the prompt (rewrites / improves the prompt fields).
  - **▶ Start Button**: Initiates the agent workflow. Triggers the right card flip to Execution View.

#### Right Card — Back: Execution View

- **Purpose**: Monitor the agent in real-time.
- **Tab Label**: "Execution"
- **Components**:
  - **Status HUD**: Displays current agent activity (e.g., "Thinking…", "Working", "Spawning Sub-agents").
  - **Real-time File Tree**: Updates live as sub-agents create new research materials in the workspace.
  - **Control Bar**:
    - **Pause Button**: Pauses execution. When paused, the right card flips back to the Prompt Editor so the user can review or edit. Resuming re-flips to Execution View.
    - **Resume Button**: Resumes a paused run.

> **Flip Trigger**: The right card flips automatically from Prompt Editor → Execution View when the user clicks Start. If paused, it flips back to Prompt Editor. The tab allows manual toggling at any time.

---

## State Transitions Summary

```
Auth Screen
  └─→ [Email Button Click]
        └─→ Welcome Splash ("Welcome back, Risa" fade in/out)
              └─→ Sidebar appears
                    └─→ Workspace Initialization Dashboard
                          └─→ [Open recent] or [Create new]
                                └─→ Two-Card Workspace View
                                      ├─ Left Card: Workspace ↔ Output
                                      └─ Right Card: Prompt ↔ Execution
```
