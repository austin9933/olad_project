# OLAD — One Learning A Day

A small React + Vite UI for tracking professional learnings and getting career-coach style advice.

## Quick start

Ensure Node.js (16+) and npm are installed, then:

```bash
cd "/Users/austinma/Library/Mobile Documents/com~apple~CloudDocs/Downloads/VSCode Projects/OLAD"
npm install
npm run dev
```

Open the app at http://localhost:5173/ (Vite will usually open it automatically).

## Build

```bash
npm run build
npm run preview
```

## Push to GitHub

1. Create a new empty repository on GitHub (do not add README/license there).
2. Add remote and push:

```bash
git remote add origin https://github.com/<your-username>/<repo-name>.git
git branch -M main
git push -u origin main
```

## Project purpose

OLAD helps you capture short professional learnings and get AI-assisted career advice and insights derived from those learnings. The UI is opinionated for quick daily entries and simple analytics.

## Repo structure (src)

- `src/olad-career-coach.tsx` — Main app component: orchestrates tabs, hooks, and modals.
- `src/main.tsx` — App entry point that mounts React.
- `src/index.css` — Tailwind entry CSS.

- `src/components/` — Presentational React components:
	- `Header.tsx` — App header and Add button.
	- `Navigation.tsx` — Tabs (My Learnings, Career Coach, Insights).
	- `SearchBar.tsx` — Search input and category selector.
	- `LearningCard.tsx` — Card UI for a single learning.
	- `LearningModal.tsx` — Add / edit learning modal form.
	- `ChatInterface.tsx` — UI for AI chat (messages + input).
	- `InsightsDashboard.tsx` — Simple analytics and AI summary trigger.
	- `LoadingState.tsx` — Loading placeholder.

- `src/hooks/` — Encapsulated logic and state:
	- `useLearnings.ts` — Loads/saves learnings from browser storage and exposes CRUD helpers.
	- `useAIChat.ts` — Chat state management and calls to AI service helper.

- `src/utils/` — Utilities and services:
	- `categories.ts` — Category list and formatting helpers.
	- `learningFilters.ts` — Filtering, stats and helper functions for learnings.
	- `aiService.ts` — Thin wrapper for AI API calls (replace model, add auth as needed).

- `src/types/learning.ts` — TypeScript types for `Learning`, `FormData`, and chat messages.

## Configuration notes

- Tailwind and PostCSS configs were converted to CommonJS (`.cjs`) to avoid ESM/CJS mismatch when `package.json` sets `type: "module"`.
- AI endpoints in `src/utils/aiService.ts` are placeholders for Claude; add authentication headers or swap provider as needed.

## Local considerations

- The app uses a `window.storage` API for persistence in the example hooks. Replace it with `localStorage`, `indexedDB`, or a backend API depending on your target environment.
- API keys and secrets should be stored in environment variables and never committed.

## Next steps (suggested)

- Add a `.env` pattern and document required keys.
- Add a GitHub Actions workflow to run `npm ci` and `npm run build` on push.  
- Improve storage abstraction for portability.

If you want, I can add a CI workflow and an example `.env` template.
