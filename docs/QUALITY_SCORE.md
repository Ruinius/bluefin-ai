# QUALITY_SCORE.md — Bluefin AI Wireframe Success Criteria

This document defines what "done" looks like for the Bluefin AI wireframe. A coding agent should evaluate its output against every criterion below before considering any phase complete.

> **Scoring**: Each criterion is pass/fail. Target: **100% pass** on all Tier 1 criteria before handoff. Tier 2 criteria are strong recommendations.

---

## Tier 1 — Must Pass (Blockers)

### 1. Navigation & Flow

| # | Criterion | Pass Condition |
|---|---|---|
| N1 | Auth → Dashboard flow | Clicking Email button navigates to the welcome splash, then the dashboard |
| N2 | Splash timing | "Welcome back, Risa" fades in, holds, fades out before dashboard renders |
| N3 | Sidebar appears post-splash | Sidebar is not visible during auth or splash; appears after splash completes |
| N4 | Sidebar collapse/expand | Both states are functional and animated |
| N5 | Workspace opens correctly | Clicking a recent workspace or "Blank workspace" loads the two-card layout |
| N6 | New Workspace button | Sidebar "New Workspace" navigates back to Workspace Initialization |

### 2. Two-Card Layout

| # | Criterion | Pass Condition |
|---|---|---|
| C1 | Left card tab toggle | "Workspace" and "Output" tabs both switch the visible face |
| C2 | Right card tab toggle | "Prompt" and "Execution" tabs both switch the visible face |
| C3 | Start button flips right card | Clicking ▶ Start flips right card from Prompt → Execution |
| C4 | Pause flips right card back | Clicking Pause flips right card from Execution → Prompt |
| C5 | Resume re-flips right card | Clicking Resume flips right card from Prompt → Execution |
| C6 | Completion flips left card | Simulated completion event flips left card from Workspace → Output |
| C7 | Flip animation | Card flip uses a visible CSS 3D rotation (not just a display swap) |

### 3. Prompt Editor

| # | Criterion | Pass Condition |
|---|---|---|
| P1 | All 7 sections present | System Prompt, Tasks 1–3, Final Output, Success Criteria, Final Instructions all render |
| P2 | Placeholder text | Every section has a gray placeholder pre-fill |
| P3 | `+` Add Task buttons | Appear between task cells; clicking inserts a new task textarea immediately below |
| P4 | `−` Remove buttons | Appear on the right edge of task cells; clicking removes that cell |
| P5 | Fixed sections | System Prompt, Final Output, Success Criteria, Final Instructions have no remove button |
| P6 | Model selector | Dropdown renders all 9 models with cost and star rating |
| P7 | Magic Wand button | Renders with correct icon; shows some visual feedback when clicked |
| P8 | Start button | Renders as a prominent CTA; triggers card flip |

### 4. Execution View

| # | Criterion | Pass Condition |
|---|---|---|
| E1 | Status HUD renders | Shows animated status text on the execution view |
| E2 | File tree updates | At least one simulated file appears after a short delay |
| E3 | Pause/Resume both render | Both buttons visible in the control bar |
| E4 | Pause navigates correctly | Flips right card to Prompt (not a blank screen, not a modal) |

### 5. Output View

| # | Criterion | Pass Condition |
|---|---|---|
| O1 | Google Doc link card | Renders a styled link card (non-functional is fine) |
| O2 | Completion banner | A celebratory animation fires when the output view first appears |
| O3 | Star rating | 1–5 star selector renders and is interactive |
| O4 | Save as skill prompt | "Save as skill?" prompt with Yes / No renders at the bottom |

### 6. Workspace Initialization Dashboard

| # | Criterion | Pass Condition |
|---|---|---|
| W1 | Recent workspaces scroll | At least 3 fake workspace cards in a horizontally scrollable row |
| W2 | Create options scroll | All 5 creation options in a horizontally scrollable row |
| W3 | Card click works | Clicking a recent workspace or "Blank workspace" navigates to the workspace view |

---

## Tier 2 — Should Pass (Quality Bar)

### Visual & Design

| # | Criterion | Pass Condition |
|---|---|---|
| V1 | Glassmorphism on cards | Cards use backdrop-filter blur + semi-transparent background |
| V2 | Gradient background | App background uses a curated gradient (not a flat color) |
| V3 | Google Fonts loaded | Inter or Outfit is used for body text; not a system default font |
| V4 | Color palette | No raw/plain colors (red, blue, green); uses the design token palette |
| V5 | Hover states | All buttons and interactive elements have visible hover effects |
| V6 | Auth screen polish | The auth card looks premium at first glance |
| V7 | Sidebar transitions | Expand/collapse is animated (not instant) |
| V8 | Scroll fade edges | Horizontal scroll rows have faded left/right edges to suggest more content |

### Interaction & Feel

| # | Criterion | Pass Condition |
|---|---|---|
| I1 | No jarring screen jumps | All transitions between screens use fade or slide animations |
| I2 | Button micro-animations | Buttons have a subtle press/scale effect on click |
| I3 | Card flip is smooth | 3D flip completes in ≤500ms with a clear rotation |
| I4 | Splash timing feels right | Total splash duration is ~2.5–3s (not too fast, not too slow) |
| I5 | Status HUD animation | Text cycles or pulses to feel "alive" during execution |

### Correctness & Completeness

| # | Criterion | Pass Condition |
|---|---|---|
| Q1 | No broken layouts at 1280px | Nothing overflows or collapses at standard desktop width |
| Q2 | All screens reachable | Every screen can be reached via the wireframe navigation flow |
| Q3 | No console errors | Browser console shows no uncaught JS errors during the full walkthrough |
| Q4 | Sidebar fake data matches | Sidebar workspace list matches the cards shown in the dashboard |

---

## Evaluation Checklist for Coding Agent

Before marking any phase complete, run through this checklist:

```
[ ] All Tier 1 criteria for this phase pass
[ ] No new Tier 2 failures introduced
[ ] Full end-to-end flow still works after changes
[ ] No console errors
[ ] Visual check at 1280px width
```

---

## Score Card Template

Use this at the end of each phase to report quality:

| Tier | Total Criteria | Passing | Score |
|---|---|---|---|
| Tier 1 (Must Pass) | 30 | — | —% |
| Tier 2 (Should Pass) | 17 | — | —% |
| **Overall** | **47** | — | —% |
