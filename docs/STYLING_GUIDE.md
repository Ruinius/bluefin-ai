# Bluefin — Style Guide

This document defines the visual language for the Bluefin project. It harmonizes the original "Premium Minimalism" aesthetic with a new "Editorial" vibe, supporting both Light and Dark modes.

---

## 1. Vision & Core Principles

- **Aesthetics**: Editorial, literary, and confident — inspired by Apple and Tesla product pages.
- **Vibe**: Clean lines, generous spacing, and a focus on content.
- **Modes**: Support both Light (Default) and Dark modes.
- **Showcase Aesthetic**: For product demos, a centered window (Product Frame) floats on a dark background (Stage).

---

## 2. Color Palette

### Light Mode (Default)
| Token | Hex | Usage |
|-------|-----|-------|
| `--bg-primary` | `#FAF9F7` | Page background — warm cream |
| `--bg-secondary` | `#F0F2F5` | Card backgrounds, input fields, table headers |
| `--bg-surface` | `#FFFFFF` | Elevated elements, clean canvas |
| `--bg-sidebar` | `#1A1F2E` | Left sidebar — dark navy |
| `--text-primary` | `#1A1A1A` | Headings, primary text — charcoal |
| `--text-secondary` | `#5C5C5C` | Descriptions, muted text — lighter charcoal |
| `--text-inverse` | `#FFFFFF` | Text on dark backgrounds |
| `--border` | `#E5E7EB` | Subtle borders, dividers |
| `--border-subtle` | `#F3F4F6` | Very faint borders |
| `--accent-color` | `#1E40AF` | Dark blue accent — section starts, highlights |

### Dark Mode
| Token | Hex | Usage |
|-------|-----|-------|
| `--bg-primary` | `#0B0F19` | Page background — dark navy |
| `--bg-secondary` | `#1E293B` | Card backgrounds, input fields, table headers |
| `--bg-surface` | `#0F172A` | Elevated elements |
| `--bg-sidebar` | `#020617` | Left sidebar — deeper navy |
| `--text-primary` | `#F8FAFC` | Headings, primary text |
| `--text-secondary` | `#94A3B8` | Descriptions, muted text |
| `--text-inverse` | `#0B0F19` | Text on light backgrounds |
| `--border` | `#334155` | Subtle borders, dividers |
| `--border-subtle` | `#1E293B` | Very faint borders |
| `--accent-color` | `#38BDF8` | Bright blue accent |

### Gradient Definitions
```css
/* Legacy/Ocean gradient — used for highlights, primary buttons, AI insights */
--gradient-ocean: linear-gradient(135deg, #60A5FA 0%, #3B82F6 40%, #7C3AED 100%);
--gradient-ocean-dark: linear-gradient(135deg, #38BDF8 0%, #0EA5E9 40%, #6366F1 100%);

/* Sidebar gradient */
--gradient-sidebar: linear-gradient(180deg, var(--bg-sidebar) 0%, #0F172A 100%);
```

### Semantic Colors
| Token | Light Hex | Dark Hex | Usage |
|-------|-----------|----------|-------|
| `--success` | `#10B981` | `#34D399` | Completed states, check marks |
| `--warning` | `#F59E0B` | `#FBBF24` | Cost indicators ($$), warnings |
| `--error` | `#EF4444` | `#F87171` | Errors, destructive actions |
| `--cursor-blue`| `#3B82F6` | `#60A5FA` | Animated cursor circle |

---

## 3. Typography

### Font Stack
Integrated Google Fonts for an editorial vibe:
```css
--font-headings: 'Cormorant Garamond', Georgia, serif;
--font-body: 'Source Serif 4', serif;
--font-primary: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', 'Inter', Roboto, Helvetica, Arial, sans-serif;
--font-mono: 'SF Mono', 'Cascadia Code', 'Fira Code', 'Consolas', monospace;
```

### Type Scale
| Level | Size | Weight | Line Height | Letter Spacing | Usage |
|-------|------|--------|-------------|----------------|-------|
| Hero / Narrative | 32px | 600 | 1.2 | -0.01em | Prologue & epilogue messages |
| H1 | 32px | 600 | 1.3 | -0.01em | Page titles ("Your workspaces") |
| H2 | 24px | 600 | 1.35 | -0.005em | Section headers |
| H3 | 18px | 500 | 1.4 | 0 | Card titles, tab labels |
| Body | 15px | 400 | 1.6 | 0 | Paragraph text, descriptions |
| Caption | 13px | 400 | 1.5 | 0.01em | Timestamps, small labels |
| Mono | 13px | 400 | 1.5 | 0 | File names, code, YAML |

### Text Rendering
```css
-webkit-font-smoothing: antialiased;
-moz-osx-font-smoothing: grayscale;
text-rendering: optimizeLegibility;
```

---

## 4. Spacing System

Use an 8px base grid. All spacing should be multiples of 4 or 8.

| Token | Value | Usage |
|-------|-------|-------|
| `--space-1` | 4px | Tight gaps (icon-to-text) |
| `--space-2` | 8px | Small internal padding |
| `--space-3` | 12px | Compact padding |
| `--space-4` | 16px | Standard padding |
| `--space-5` | 24px | Section gaps |
| `--space-6` | 32px | Large gaps |
| `--space-7` | 48px | Section separators |
| `--space-8` | 64px | Major layout gaps |

---

## 5. Borders & Corners

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | 8px | Small elements (buttons, inputs, tags) |
| `--radius-md` | 12px | Cards, modals |
| `--radius-lg` | 16px | Large cards, panels |
| `--radius-xl` | 24px | Hero elements |
| `--radius-full` | 9999px | Circular (avatars, cursor dot) |

Border style:
```css
border: 1px solid var(--border);
```

---

## 6. Shadows & Elevation

Three levels of elevation to create depth hierarchy:

| Level | CSS | Usage |
|-------|-----|-------|
| Low | `0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.06)` | Cards at rest |
| Medium | `0 4px 12px rgba(0,0,0,0.06), 0 2px 4px rgba(0,0,0,0.04)` | Hovered cards, dropdowns |
| High | `0 12px 40px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.04)` | Modals, focused elements |

---

## 7. Component Specifications

### Left Sidebar
- Width: **56px** (thin, icon-only)
- Background: `var(--gradient-sidebar)`
- Icons: **20px**, white, `opacity: 0.7` → `1.0` on hover
- Spacing between items: `var(--space-5)`
- Transition: `opacity 0.2s ease`

### Cards (Workspace cards, Template cards)
- Background: `var(--bg-surface)`
- Border: `1px solid var(--border)`
- Border-radius: `var(--radius-md)`
- Padding: `var(--space-4)` to `var(--space-5)`
- Shadow: Low elevation at rest → Medium on hover
- Hover: slight `translateY(-2px)` lift, shadow increase
- Transition: `all 0.25s cubic-bezier(0.4, 0, 0.2, 1)`

### Template Cards (Start a new workspace)
- Fixed width: ~160px
- Fixed height: ~180px
- Icon: centered, 40px, colored with accent gradient
- Label: below icon, `H3` weight
- Horizontal scroll container with `gap: var(--space-4)`

### Interactive Elements & Button Logic
1. **Initial State**: Buttons must load quickly. If dependencies are not met, they start `disabled`.
2. **Enable Condition**: Buttons become `enabled` *only* after specific conditions are fully met.
3. **Click Behavior**: Upon click, the button must **immediately** transition to a `disabled` (loading) state.
4. **Cross-Component Signaling**: Clicking a primary action button should immediately signal other dependent buttons to disable.

### Buttons
- Primary: `var(--gradient-ocean)` background, white text, `var(--radius-sm)`
- Secondary: transparent, `var(--accent-color)` text, `1px solid var(--accent-color)`
- Ghost: transparent, `var(--text-secondary)` text
- All: `padding: 10px 20px`, `font-weight: 500`, `font-size: 14px`

### Search Bar
- Background: `var(--bg-secondary)`
- Border: `1px solid var(--border)` → `var(--accent-color)` on focus
- Border-radius: `var(--radius-sm)`
- Padding: `10px 16px`

### Tabs (Plan | Workspace | Preview)
- Style: underline tabs
- Inactive: `var(--text-secondary)`, no underline
- Active: `var(--accent-color)`, 2px bottom border
- Transition: color and border `0.2s ease`
- Font: `H3` size, `weight 500`

### Model Selector Dropdown
- Trigger: styled like a select box with current model name + chevron
- Dropdown: `var(--bg-surface)` bg, `var(--radius-md)`, High shadow
- Each row: model name, cost indicator (e.g., $$$), and user rating
- Hover: `var(--bg-secondary)` background

### Animated Cursor
- Circle: 32px diameter, `var(--cursor-blue)`, `opacity: 0.6`
- Inner dot: 8px, `var(--cursor-blue)`, `opacity: 1.0`
- Click animation: scale down to 0.7 then back to 1.0 over 200ms

### File Tree (Workspace tab)
- Monospace font: `var(--font-mono)`
- Folder/File icons: 📁/📄 emoji or inline SVG
- Indentation: 20px per level
- New file animation: slide in from left + fade in, 300ms
- "Being edited" indicator: small pulsing dot (green `var(--success)`)

### Google Docs Preview
- White page centered in the panel with subtle shadow (High elevation)
- Simplified toolbar bar at top
- Page title in large text
- Body text appearing character-by-character

---

## 8. Mission Control & Intelligence Stream

The "Mission Control" panel provides a high-fidelity, real-time command center.

- **Message Bubbles**: Rounded-md bubbles with a `2px` bottom-right radius for a distinct "log" feel.
- **AI Insights**:
  - **Background**: `var(--gradient-ocean)`.
  - **Text**: White.
  - **Shadow**: `0 4px 12px rgba(0, 0, 0, 0.1)`.
- **System Logs**:
  - **Background**: Transparent with subtle border or `var(--bg-secondary)`.
  - **Text**: `var(--text-primary)`.
- **Source Tags**: Small, uppercase badges indicating the origin (SYSTEM, GEMINI).

---

## 9. Table Design ("The Gold Standard")

- **Container Card**:
  - **Background**: `var(--bg-surface)`.
  - **Border**: `1px solid var(--border)`.
  - **Radius**: `var(--radius-md)`.
  - **Shadow**: Low elevation.
- **Header (Thead)**:
  - **Background**: `var(--bg-secondary)`.
  - **Border**: Bottom `1px solid var(--border)`.
  - **Text**: Uppercase, `0.75rem`, weight `600`, tracking `0.05em`.
  - **Color**: `var(--text-secondary)`.
  - **Padding**: `1rem 1.5rem`.
- **Rows (Tr)**:
  - **Height**: Fixed `48px` minimum.
  - **Border**: Bottom `1px solid var(--border-subtle)`.
  - **Hover**: Transitions to `var(--bg-secondary)`.
- **Cells (Td)**:
  - **Padding**: `0.75rem 1.5rem`.
  - **Alignment**: Text left, numbers right (`font-variant-numeric: tabular-nums`).
- **Badges & Pills**:
  - Full pill shape, `0.75rem`, weight `600`.
  - Use semantic colors (`--success`, `--warning`, etc.) with `10%` opacity background and full opacity text.

---

## 10. Product Frame & Dark Backdrop

The product demo is presented as a centered window floating on a dark background, creating a "showcase" or "stage" aesthetic.

### Dark Backdrop
- **Color**: `#0D1117` (Light Mode) or `#05070A` (Dark Mode).
- Covers the entire viewport behind the product frame.
- Fades in/out during transitions.

### Product Frame
- **Max Width**: `1280px`.
- **Max Height**: `800px`.
- **Background**: `var(--bg-primary)`.
- **Radius**: `var(--radius-lg)`.
- **Shadow**: `0 0 80px rgba(0, 0, 0, 0.1), 0 0 40px rgba(0, 0, 0, 0.2)`.
- Centered in viewport.

---

## 11. Animation & Timing Guidelines

- **Standard Easing**: `cubic-bezier(0.4, 0, 0.2, 1)`
- **Duration**: Fade (400-600ms), Hover (250ms), Cursor (600-800ms).

### Scroll Section Heights (Total: ~1,550vh)
| Section | Scroll Height | Content |
|---------|---------------|---------|
| 0.0 — Instructions | 100vh | Zero-dependency notice & scroll prompt |
| 0 — Opening | 100vh | Opening statement |
| 1 — Problem | 150vh | Three quotes with stagger |
| 2 — Transition | 80vh | Fade to product |
| 3 — Welcome | 100vh | Welcome message |
| 4 — Dashboard | 100vh | Dashboard layout |
| 5 — Click Research | 80vh | Cursor animation |
| 6 — Workspace | 100vh | Layout appears |
| 7 — Model select | 120vh | Dropdown + selection |
| 8 — Edit & execute | 150vh | Multiple edits + typing |
| 9 — Workspace tab | 120vh | Files populating |
| 10 — Preview tab | 150vh | Google Docs being written |
| 11–13 — Closing | 100vh each | Three closing messages |

---

## 12. Inline SVG Icons Needed

All icons must be inline SVGs to maintain zero-dependency status.
- **Bluefin logo**: Custom mark, ocean gradient.
- **Settings (gear)**: Line icon, 20px.
- **Search (magnifying glass)**: Line icon, 16px.
- **Blank workspace**: Minimal, line style.
- **Research**: Line/filled hybrid.
- **Google Docs logo**: Simplified inline SVG.
- **Google Slides logo**: Simplified inline SVG.
- **Pause**: AI agent panel.
- **Chevron down**: Small, line style.
- **Checkmark**: Line icon.
- **Folder/File**: Line/filled icons.
