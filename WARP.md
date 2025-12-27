# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Repository overview

This repository is a small, static, front‑end project that implements a "Daily Practice" site:
- `index.html` defines the page structure, content sections, and the DOM elements that the JavaScript logic binds to.
- `style.css` provides the Duolingo‑inspired visual theme, layout, and responsive behavior.
- `script.js` contains all application logic for selecting the daily question, handling answers, showing explanations, and tracking the user streak via `localStorage`.

There is no build pipeline, bundler, or test framework configured; everything runs directly in the browser.

## Running the app locally (common commands)

From the project root (`/Users/mukilan/Daily practice`):

- Serve the site with a simple static server (Python 3):
  - `python -m http.server 8000`
  - Then open `http://localhost:8000/` in a browser and load `index.html`.

- On macOS, you can also open the file directly in a browser without a server:
  - `open index.html`

### Build, lint, and tests

- Build: not applicable. The site is pure HTML/CSS/JS with no build step.
- Lint/format: there is no configured linter or formatter; use your preferred tools locally if needed (e.g., Prettier/ESLint) but note they are not part of this repo.
- Tests: there is no automated test suite or test runner configured.

## High‑level architecture and data flow

### HTML structure and key DOM elements (`index.html`)

`index.html` provides:
- An application shell (`.app-shell`) with a header, main content area, informational sections, and footer.
- A **streak pill** in the header with `id="streak-pill"` and `id="streak-count"`. The JavaScript updates `#streak-count` with the current streak value.
- The **question card**:
  - `#question-text`: filled by JavaScript with today’s question prompt.
  - `#answer-form` with `#answer-input`: used for answer submission.
  - `#feedback`: text feedback area updated after submission.
  - `#explanation-card` / `#explanation-text`: hidden until an answer is checked, then populated with the explanation.
- Informational sections explaining deployment, attracting viewers, and using ads. These are static content only.

JavaScript logic assumes these `id` attributes exist and are unique. Changing them requires updating the corresponding selectors in `script.js`.

### Core application logic (`script.js`)

`script.js` is responsible for all dynamic behavior and is organized around a few key concepts:

1. **Question bank**
   - `questions`: an array of objects with `prompt`, `answer`, and `explanation` fields.
   - To add or modify questions, edit this array. The rest of the logic uses it as a read‑only data source.

2. **Daily question selection**
   - `getTodayString()` returns today’s date as `YYYY-MM-DD`.
   - `getTodayQuestion()` computes an index based on the calendar day:
     - `const index = new Date(today).getDate() % questions.length;`
   - This makes the displayed question deterministic for a given date without needing a backend or server‑side state.

3. **Streak tracking with localStorage**
   - Two keys are used in `localStorage`:
     - `STREAK_COUNT_KEY = "dailyPracticeStreakCount"`
     - `LAST_DATE_KEY = "dailyPracticeLastDate"` (date string, `YYYY-MM-DD`).
   - `loadStreak()` reads these values and normalizes them into `{ count, lastDate }`.
   - `saveStreak(count, lastDate)` persists updates back to `localStorage`.
   - `updateStreakAfterCorrect()` encapsulates all streak rules:
     - If there is no previous date, streak starts at 1.
     - If the last correct answer was **today**, the streak is left unchanged.
     - If the last correct answer was **yesterday**, the streak increments by 1.
     - Any gap of one or more missed days resets the streak to 1.
   - `renderStreakPill()` reads the stored count and updates `#streak-count` in the header.

4. **Feedback and messaging**
   - `positiveMessages`: an array of encouragement strings.
   - `getRandomPositiveMessage()` selects one at random for successful answers.
   - `showFeedback(message, type)` updates `#feedback` text and toggles CSS classes `feedback--success` or `feedback--error` to switch styling.

5. **Initialization and event handling**
   - `setupDailyPractice()` wires everything together:
     - Selects the DOM elements (`#question-text`, `#answer-input`, `#explanation-card`, `#explanation-text`, `#answer-form`).
     - Sets the current question prompt into `#question-text` using `getTodayQuestion()`.
     - Calls `renderStreakPill()` once on load so the streak is visible immediately.
     - Attaches a `submit` listener to `#answer-form`:
       - Prevents default form submission to avoid a page reload.
       - Normalizes the user answer and the expected `question.answer` to lower‑case strings and compares them for exact equality.
       - Always shows the explanation card and fills `#explanation-text`.
       - On correct answer:
         - Calls `updateStreakAfterCorrect()` and then `renderStreakPill()`.
         - Shows a success message including the new streak value.
       - On incorrect answer:
         - Shows a friendly error message encouraging the user to try again the next day.
   - `window.addEventListener("DOMContentLoaded", setupDailyPractice);` ensures wiring happens only after the DOM is ready.

If you modify DOM structure in `index.html`, ensure the element IDs used here remain valid or update the selectors accordingly.

### Styling and layout (`style.css`)

`style.css` defines the visual identity and layout:
- CSS custom properties under `:root` control colors, radii, shadows, and timing.
- Layout is organized around:
  - `.app-shell` as the main content container.
  - `.app-header` and `.main-layout` for the primary two‑column layout on larger screens.
  - `.card` for reusable card styling (
    question, tips, explanation).
- Responsive behavior:
  - At widths below 900px, the main layout collapses to a single column and the header becomes vertical.
  - At widths below 600px, padding is reduced and the primary button becomes full‑width.
- Utility classes:
  - `.feedback--success` / `.feedback--error` change feedback color.
  - `.sr-only` provides accessible, screen‑reader‑only text.

Any new interactive elements should align with these existing layout patterns and class names to maintain consistency.

## Practical extension points

- **Add or adjust questions**: edit the `questions` array in `script.js` (keep the same shape: `prompt`, `answer`, `explanation`).
- **Change streak behavior**: update `updateStreakAfterCorrect()` and keep its use of `STREAK_COUNT_KEY` and `LAST_DATE_KEY` in sync with any new logic.
- **Modify layout/theme**: adjust CSS variables and shared classes (`.card`, `.primary-button`, etc.) in `style.css`; the JS does not depend on specific colors or typography, only on IDs and a few class names for structure.
