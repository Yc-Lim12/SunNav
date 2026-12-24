# SunNav

A smart-campus companion prototype for Sunway University: 3D/2D campus map, seat finder, library booking, friend radar, staff directory and a points and rewards system, in English, Malay and Chinese.

It is a **front-end prototype**. There is no server or database: sign-in accepts anything, all data is sample data, and everything resets when the page reloads.

## Run it

Needs Node.js 22 or newer.

```bash
npm install
```

```bash
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Website build in `dist/`, for any static host |
| `npm run build:standalone` | One self-contained file, `dist-standalone/index.html`; opens with a double-click |
| `npm run lint` | ESLint |
| `npm test` | Unit and component tests |
| `npm run test:e2e` | Browser tests; run both builds first |

If the browser tests can't find a browser, run `npx playwright install chromium` once.

## Layout

```
src/
  app/         App.jsx (routing) and session.js (points, vouchers, bookings, friends)
  components/  shared UI: buttons, cards, icons, phone frame, error boundary
  features/    one folder per area: map, seats, rewards, friends, directory, ...
  hooks/       useSession, useToast
  i18n/        en.js, ms.js, zh.js
  lib/         small helpers
  theme/       colour palettes
  tweaks/      design-tool panel, opened by a message from the embedding page
tests/unit     Vitest
tests/e2e      Playwright
```

- **Adding text:** add the key to all three files in `src/i18n`; a test fails if one is missing.
- **Changing points or booking rules:** edit `src/app/session.js`. State that must survive leaving a screen belongs there, not in the screen.

`SunNavNavyStandalone (28).html` is the original single-file version, kept for reference. `src/` replaces it.

See [the engineering review](docs/ENGINEERING_REVIEW.md) for what changed and what is still open.
