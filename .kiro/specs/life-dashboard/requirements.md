# Requirements — Life Dashboard

## Project Overview
A To-Do List Life Dashboard built with HTML, CSS, and Vanilla JavaScript. A simple dashboard that helps users organize their day.

---

## Functional Requirements

### FR-1: Greeting
- Display current time (HH:MM:SS) updated every second
- Display current date (e.g. Friday, July 3, 2026)
- Show a greeting based on the time of day:
  - 05:00–11:59 → Good Morning
  - 12:00–16:59 → Good Afternoon
  - 17:00–20:59 → Good Evening
  - 21:00–04:59 → Good Night

### FR-2: Focus Timer
- Default duration: 25 minutes (Pomodoro)
- Start button: begins countdown
- Stop button: pauses countdown
- Reset button: resets to 25:00
- Alert/notification when timer reaches 00:00

### FR-3: To-Do List
- Add new tasks via input field
- Edit existing tasks inline
- Mark tasks as done (checkbox + strikethrough)
- Delete tasks
- Persist tasks using browser LocalStorage

### FR-4: Quick Links
- Add a link with a name and URL
- Display links as clickable buttons opening in a new tab
- Delete individual links
- Persist links using browser LocalStorage

---

## Challenge Requirements (3 of 5 chosen)

### CH-1: Light / Dark Mode
- Toggle button to switch between light and dark theme
- Theme persisted in LocalStorage

### CH-2: Custom Name in Greeting
- User can input their name
- Name is displayed alongside the greeting (e.g. "Good Morning, Raka!")
- Name persisted in LocalStorage

### CH-3: Prevent Duplicate Tasks
- Block adding a task that already exists (case-insensitive comparison)
- Show an error message when a duplicate is detected
- Also check for duplicates when editing a task

---

## Technical Constraints

### TC-1: Technology Stack
- HTML for structure
- CSS for styling
- Vanilla JavaScript (no frameworks like React, Vue, etc.)
- No backend server required

### TC-2: Data Storage
- Use browser Local Storage API
- All data stored client-side only

### TC-3: Browser Compatibility
- Must work in modern browsers (Chrome, Firefox, Edge, Safari)

### TC-4: Folder Structure
- Only 1 CSS file inside `css/`
- Only 1 JavaScript file inside `js/`

---

## Non-Functional Requirements

### NFR-1: Simplicity
- Clean, minimal interface
- Easy to understand and use
- No complex setup required
- No test setup required

### NFR-2: Performance
- Fast load time
- Responsive UI interactions
- No noticeable lag when updating data

### NFR-3: Visual Design
- User-friendly aesthetic
- Clear visual hierarchy
- Readable typography
- Responsive layout (mobile-friendly)
