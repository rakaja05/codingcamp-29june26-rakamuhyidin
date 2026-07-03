# Design — Life Dashboard

## Architecture Overview

Single-page web application with no build tools or frameworks. All logic lives in one HTML file, one CSS file, and one JavaScript file.

```
codingcamp-29june26-rakamuhyidin/
├── index.html          ← App entry point, full HTML structure
├── css/
│   └── style.css       ← All styles, CSS variables for theming
├── js/
│   └── app.js          ← All JavaScript logic
├── .kiro/
│   └── specs/
│       └── life-dashboard/
│           ├── requirements.md
│           ├── design.md
│           └── tasks.md
└── README.md
```

---

## UI Layout

```
┌─────────────────────────────────────────────┐
│               HEADER                        │
│  [☀️ Dark Mode]                (top right)  │
│         10:45:22                            │
│     Friday, July 3, 2026                   │
│        Good Morning, Raka!                  │
│    Halo, Raka 👋  [✏️ edit name]            │
└─────────────────────────────────────────────┘
┌──────────────────┐  ┌──────────────────────┐
│   Focus Timer    │  │       Tasks           │
│                  │  │ [input...........][Add]│
│     25:00        │  │ ☐ belanja     [✏️][Del]│
│  [Start][Stop]   │  │ ☑ belajar     [✏️][Del]│
│  [Reset]         │  │                      │
└──────────────────┘  └──────────────────────┘
┌─────────────────────────────────────────────┐
│  Quick Links                                │
│  [Link name] [https://...] [Add Link]       │
│  [Google ✕] [Gmail ✕] [YouTube ✕]          │
└─────────────────────────────────────────────┘
```

---

## Component Design

### 1. Clock & Greeting
- Runs on `setInterval` every 1000ms
- Reads `userName` from LocalStorage to personalize greeting
- `getGreeting(hour)` returns string based on hour range

### 2. Custom Name
- Hidden form shown on edit button click
- Saves to `localStorage.setItem('userName', name)`
- Updates greeting display immediately

### 3. Theme Toggle
- `data-theme` attribute on `<html>` element
- CSS variables defined for both `[data-theme="light"]` and `[data-theme="dark"]`
- Saved to `localStorage.setItem('theme', theme)`

### 4. Focus Timer
- State: `timerSeconds` (integer), `timerRunning` (boolean), `timerInterval` (interval ID)
- Start: sets interval decrementing `timerSeconds` each second
- Stop: clears interval
- Reset: clears interval, resets `timerSeconds` to 1500 (25 × 60)
- Alert when `timerSeconds` reaches 0

### 5. To-Do List
- Data model: `Array<{ id: string, text: string, done: boolean }>`
- Stored as JSON string in `localStorage` key `"tasks"`
- `generateId()` uses `Date.now().toString(36)` for unique IDs
- Duplicate check: `tasks.some(t => t.text.toLowerCase() === input.toLowerCase())`
- Edit: replaces `<span>` with `<input>` inline, saves on Enter or save button

### 6. Quick Links
- Data model: `Array<{ id: string, name: string, url: string }>`
- Stored as JSON string in `localStorage` key `"quickLinks"`
- Auto-prepends `https://` if missing from URL input
- Opens links in new tab with `target="_blank" rel="noopener noreferrer"`

---

## CSS Architecture

### Theme Variables
All colors defined as CSS custom properties on `:root` (light) and `[data-theme="dark"]`:

| Variable | Purpose |
|---|---|
| `--bg-main` | Page background |
| `--bg-card` | Card background |
| `--bg-header` | Header gradient |
| `--text-primary` | Main text color |
| `--btn-primary-bg` | Primary button color |
| `--timer-color` | Timer display color |
| `--shadow` | Card drop shadow |

### Grid Layout
- Dashboard uses CSS Grid: `grid-template-columns: 1fr 1fr`
- Timer (col 1), Tasks (col 2), Links (col 1 / -1 full width)
- Responsive: single column on screens ≤ 640px

---

## LocalStorage Keys

| Key | Type | Description |
|---|---|---|
| `tasks` | JSON Array | To-do task list |
| `quickLinks` | JSON Array | Quick link list |
| `userName` | String | User's display name |
| `theme` | String | `"light"` or `"dark"` |
