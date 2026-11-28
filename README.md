# Gym & Fitness

React + MUI starter based on [Trello commit 3052de4 (basic_layout)](https://github.com/ngtdat161005/trello-/commit/3052de4886aa1814a2401a339b41cc1774854aa5).

## Run

Use Node.js 18 or newer. This project was checked with Node.js 20.20.2 and npm 10.8.2.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Stop the server with Ctrl+C.

```sh
npm run lint
npm run build
npm run preview
```

## Files

- `src/main.jsx`: starts React and connects the MUI theme and CssBaseline.
- `src/App.jsx`: public routes and the protected Admin schedule route.
- `src/context/`: authentication, public API data and Admin schedule providers.
- `src/pages/`: Home, Membership, Classes, Class Details, Contact, Login, Register and Admin Sessions.
- `src/theme.js`: shared palette and layout heights.
- `.eslintrc.cjs`: Trello coding conventions.

## Adaptations from the commit

- Project name and document title changed to Gym & Fitness.
- npm and `package-lock.json` replace Yarn; dependency ranges remain those from the commit. Installed core versions: React/React DOM 18.3.1, MUI 5.18.0, Vite 4.5.14 and ESLint 8.57.1. This is not an exact replay of the original `yarn.lock`.
- The dev server listens on 127.0.0.1 rather than all network interfaces.
- Removed unused imports/debug logging and applied the existing ESLint formatting rules.
- Replaced the unsupported ESLint import-rule `regex` option with `paths` for the installed MUI packages. Direct component/module imports are still allowed.
- Moved the dark palette inside `colorSchemes`, as required by [MUI 5 theming](https://v5.mui.com/material-ui/experimental-api/css-theme-variables/customization/).
- Removed unused files from the previous default Vite scaffold. The Trello demo layout, labels and theme token names remain for comparison while learning.

The starter does not yet implement the Gym website or PHP/database integration.

## Dependency check

At initialization, `npm audit` reported two affected packages: Vite (high) and esbuild (moderate), in development tooling. They remain unresolved in this old toolchain. No forced major upgrade was applied. The localhost binding is not a complete fix for those advisories; review tooling updates before broader use.

## Playlist colors

The palette uses the CSS values the user previously supplied from the Gym playlist. Video frames could not be fetched during this change; this is not a claim of a new frame-by-frame comparison.

- `primary.main`: `hsl(72, 100%, 50%)` (lime accent).
- Dark `background.default`: `hsl(222, 30%, 14%)`; `background.paper`: `hsl(223, 26%, 17%)`.
- Dark `text.primary`: `hsl(0, 0%, 95%)`; `text.secondary`: `hsl(0, 0%, 60%)`.
- Dark `divider`: `hsla(0, 0%, 0%, 0.2)`.

`App.jsx` now reads background/text palette tokens; the existing layout heights are unchanged. `main.jsx` sets `defaultMode="dark"`. Existing saved mode choices still take priority: choose Dark from the Mode menu if the browser remembers Light or System. Light/System remain available; the light scheme uses the lime accent with the standard MUI light surfaces/text, since the supplied CSS only defines the dark appearance.

## PHP API and database

Run the existing XAMPP Apache/MySQL services. The backend is maintained in the
separate gym-api repository. Copy its config/db.example.php to config/db.php and
enter your local connection settings. Real db.php credentials are not tracked.
The existing Vite proxy forwards /gym-api to Apache on http://127.0.0.1.

For a fresh database, use database/gym_fitness.sql (it recreates the sample tables).
For an existing database, review the one-time scripts in database/migrations;
do not reimport the seed over data you need to keep.

## Local version control

Frontend and PHP backend are separate local repositories on branch main.
node_modules, dist, editor settings and local credentials are excluded.
Use small commits for each subsequent completed change. No GitHub remote or push
is configured by this setup.
