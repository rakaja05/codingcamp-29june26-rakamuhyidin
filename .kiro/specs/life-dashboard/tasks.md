# Implementation Plan: Life Dashboard

## Overview
Build a To-Do List Life Dashboard as a single-page web app using HTML, CSS, and Vanilla JavaScript. The app includes a greeting with live clock, a focus timer, a to-do list, and quick links — all persisted via LocalStorage. Three challenges are implemented: Light/Dark Mode, Custom Name in Greeting, and Prevent Duplicate Tasks.

## Tasks

- [ ] 1. Project Setup
  - Create `index.html` with full semantic HTML structure
  - Create `css/style.css` with CSS variables for light and dark theming
  - Create `js/app.js` as the single JavaScript file
  - Link CSS and JS correctly in `index.html`
  - **Outcome:** Project opens in browser with no errors

- [ ] 2. Greeting & Clock
  - Display live clock (HH:MM:SS) updating every second via `setInterval`
  - Display current date in readable format (e.g. Friday, July 3, 2026)
  - Show time-based greeting: Good Morning / Afternoon / Evening / Night
  - **Outcome:** Header shows correct time, date, and greeting at all hours

- [ ] 3. Custom Name in Greeting (Challenge CH-2)
  - Add edit button (✏️) that reveals a name input form
  - Save name to `localStorage` key `userName`
  - Display name in greeting (e.g. "Good Morning, Raka!")
  - Add cancel button to dismiss form without saving
  - **Outcome:** Name persists after page reload and appears in greeting

- [ ] 4. Light / Dark Mode (Challenge CH-1)
  - Add toggle button in header
  - Switch `data-theme` attribute on `<html>` between `light` and `dark`
  - Define all colors as CSS variables for both themes
  - Persist chosen theme in `localStorage` key `theme`
  - **Outcome:** Theme switches correctly and is remembered on reload

- [ ] 5. Focus Timer
  - Show 25:00 countdown display
  - Start button begins the countdown
  - Stop button pauses the countdown
  - Reset button returns to 25:00
  - Alert user when timer reaches 00:00
  - **Outcome:** Timer counts down accurately and resets correctly

- [ ] 6. To-Do List — Core
  - Input field to add new tasks
  - Render task list from `localStorage` on page load
  - Checkbox to mark task as done (strikethrough style)
  - Delete button removes task from list and `localStorage`
  - Save tasks to `localStorage` on every change
  - **Outcome:** Tasks persist across page reloads

- [ ] 7. To-Do List — Edit & Duplicate Prevention (Challenge CH-3)
  - Edit button replaces task text with inline input field
  - Save edited task on Enter key or save button click
  - Escape key cancels edit without saving
  - Block adding a task that already exists (case-insensitive)
  - Block editing a task to a name that already exists
  - Show warning message when duplicate is detected, auto-hide after 2.5s
  - **Outcome:** No duplicate tasks can exist in the list

- [ ] 8. Quick Links
  - Input fields for link name and URL
  - Add Link button appends a clickable link button
  - Links open in a new tab with `rel="noopener noreferrer"`
  - Auto-prepend `https://` if missing from URL
  - Delete (✕) button removes individual links
  - Persist links in `localStorage` key `quickLinks`
  - **Outcome:** Links persist and open correctly in new tab

- [ ] 9. Responsive Layout & Accessibility
  - CSS Grid layout: timer and tasks side-by-side, links full width
  - Single column layout on screens ≤ 640px
  - Add `aria-label` attributes to all interactive elements
  - **Outcome:** App is usable on both desktop and mobile screens

- [ ] 10. Deployment
  - Push all source code including `.kiro` folder to GitHub repository
  - Enable GitHub Pages from the `main` branch
  - Verify live site loads and all features work correctly
  - Submit AWS Builder ID, GitHub Repo URL, and live site URL on Paperform
  - **Outcome:** Live site is accessible via GitHub Pages URL

## Task Dependency Graph

```json
{
  "waves": [
    { "wave": 1, "tasks": [1] },
    { "wave": 2, "tasks": [2, 4, 5, 6, 8] },
    { "wave": 3, "tasks": [3, 7, 9] },
    { "wave": 4, "tasks": [10] }
  ]
}
```

## Notes
- All tasks 1–9 are already completed in the current codebase.
- Task 10 (Deployment) is the only remaining step before submission.
- Deadline: Saturday at 11:59 WIB.
- Make sure the `.kiro` folder is included when pushing to GitHub (required for submission).
