# AETHER — Spatial Liquid Glass Productivity Workspace

A complete, zero-dependency, offline-capable web application uniting **Tasks Studio**, **Notes Atelier**, **Habit Lab**, and a **Deep Work Focus Engine** inside an adaptive Liquid Glass interface engineered for **Mobile**, **Tablet**, and **Desktop**.

## Features Included

### 1. Spatial Overview & Telemetry
- **Triple-Ring SVG Instrument**: Live completion rings for Tasks Velocity, Habit Rituals, and Deep Focus minutes with overall Momentum Score.
- **Deep Work Focus Engine**: Pomodoro (`25m`), Short Break (`5m`), and Long Break (`15m`) modes, `+5m` extension, linked active task selector, live top-bar Focus Pill sync, and daily session tracking.
- **Habit Pulse Strip**: One-tap daily check-ins with live streak counters.
- **Priority Stream**: High-leverage tasks with instant completion, micro-confetti bursts, and slide-over inspection.
- **14-Day Momentum Telemetry Chart**: Interactive SVG dual-area chart tracking tasks and habits over the last 14 days.

### 2. Tasks Studio
- **Three Synchronized Views**:
  - **Precision List**: Filter by status (`All`, `Active`, `Completed`) and priority (`Urgent`, `High`, `Medium`, `Low`), sort by Priority, Due Date, or Newest.
  - **Kanban Board**: Three columns (`To Do`, `In Progress`, `Done`) with HTML5 drag-and-drop on desktop and touch-friendly move buttons + horizontal scroll-snap on mobile/tablet.
  - **2×2 Eisenhower Matrix**: `Q1 Do First`, `Q2 Schedule`, `Q3 Delegate`, and `Q4 Backlog` with drag-and-drop assignment.
- **Task Inspector Drawer / Bottom Sheet**: Edit title, status, priority, Eisenhower quadrant, due date, category tag, notes, interactive subtasks checklist, and delete with **Undo** recovery.

### 3. Notes Atelier
- **Responsive Master-Detail Layout**: Side-by-side workspace on desktop/tablet and native master-to-detail navigation on mobile.
- **Rich Formatting Toolbar**: `H1`, `H2`, `Bold`, `Italic`, `Bullet List`, `Checklist`, `Blockquote`, and `Code Snippet` helpers.
- **Zen Focus Mode**: Distraction-free full-width writing mode (`Esc` to exit).
- **Convert to Task**: Turn any note into an actionable task in one click, plus pin notes, filter by `#tag`, and inspect live word/character/reading-time stats.

### 4. Habit Lab
- **Ritual Time-of-Day Filtering**: Filter habits by `All Rituals`, `Morning`, `Anytime`, and `Evening`.
- **7-Day Interactive Check-In Matrix**: Toggle today or backfill the past 6 days with automatic current & best streak calculation.
- **Inline Modify & Delete with Undo**: Edit habit title, ritual window, weekly target, emoji emblem, and accent glow while preserving history, or delete with a confirmation dialog and instant **Undo** toast.
- **84-Day Consistency Heatmap**: 12-week rolling adherence matrix with interactive day inspection.

### 5. Adaptive UI & Studio Preferences
- **Three Theme Universes**: *Obsidian Glass* (dark spatial aurora), *Alabaster Atelier* (editorial light), and *Phosphor OLED* (high-contrast terminal).
- **Built-in Preview Viewport Switcher**: Test `Auto`, `Mobile 390`, and `Tablet 820` layouts directly from Studio Preferences.
- **Live Glass Blur Slider (`0px–32px`)**, **Airy / Compact Density**, **Reduced Motion**, **Synthesized Web Audio Feedback**, **Spotlight Command Palette (`Cmd/Ctrl + K`)**, and **JSON Export / Import / Reset**.

## Project Structure

```text
aether-workspace/
├── index.html                  # Semantic HTML5 shell, views, modals & bottom sheets
├── css/
│   └── styles.css              # Liquid Glass design tokens, 3 themes & responsive rules
├── js/
│   └── app.js                  # State engine, localStorage persistence, Web Audio & modules
├── manifest.json               # PWA Web App Manifest
├── sw.js                       # Offline Service Worker
├── package.json                # Local dev server scripts
├── .github/workflows/deploy.yml # Automated GitHub Pages deployment
├── .gitignore
├── LICENSE
└── README.md
```

## Quick Start & GitHub Deployment

1. **Run Locally (Zero Build Required)**:
   - Open `index.html` directly in any modern browser, or start a local server:
     ```bash
     npm start
     # or
     npx serve .
     ```
2. **Deploy to GitHub Pages**:
   - Push this repository to GitHub (`main` branch).
   - Go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
   - The included `.github/workflows/deploy.yml` workflow automatically publishes the app.
