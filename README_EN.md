# next-2048

English | [中文](./README.md)

A 2048 mini-game developed with Next.js App Router, featuring smooth animations, score tracking, and mobile adaptation. Can be quickly run locally or deployed to Vercel.

<p align="center">
  <img src="./public/next.svg" alt="Next Logo" width="64" />
</p>

## Features

- Pure frontend implementation of 2048 game logic and state management (custom Hook)
- Smooth animations and responsive layout, excellent experience on both desktop and mobile
- High score recording (extendable to LocalStorage or backend persistence)
- Modern tech stack: Next.js 14, TypeScript, Tailwind/PostCSS
- Clean component splitting: board, tiles, score panel

## Tech Stack

- Framework: [Next.js](https://nextjs.org) (App Router)
- Language: TypeScript / React 18
- Styles: TailwindCSS (integrated via PostCSS)
- Package Manager: pnpm (also supports npm/yarn/bun)

## Installation & Running

Ensure Node.js >= 18. Recommended to use pnpm.

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
# Visit http://localhost:3000

# Production build
pnpm build

# Production start (requires build first)
pnpm start
```

Also supports other package managers:

```bash
# npm
npm install
npm run dev

# yarn
yarn
yarn dev

# bun
bun install
bun dev
```

## Directory Structure

```
.
├─ app/
│  ├─ page.tsx           # Home page: mount game component
│  ├─ layout.tsx         # Global layout
│  └─ globals.css        # Global styles (with Tailwind directives)
├─ components/
│  ├─ Game2048.tsx       # Game container, overall control
│  ├─ GameBoard.tsx      # Board grid rendering
│  ├─ GameTile.tsx       # Single tile with animation
│  └─ GameScore.tsx      # Score and high score
├─ hooks/
│  └─ useGame2048.tsx    # Core game logic Hook (slide/merge/random generation/state)
├─ public/               # Static assets
├─ next.config.ts        # Next.js configuration
├─ postcss.config.mjs    # PostCSS/Tailwind configuration
├─ tsconfig.json         # TypeScript configuration
├─ package.json
└─ README.md
```

## How to Play

- Objective: Merge tiles with the same number to eventually get the 2048 tile.
- Controls:
  - Desktop: Use arrow keys (↑ ↓ ← →) to move tiles.
  - Mobile: Supports touch swipe gestures (up/down/left/right).
- Rules:
  - Each move slides all tiles in that direction, adjacent tiles with the same value merge into their sum.
  - After each valid move, a new 2 or 4 tile is randomly generated.
  - Game ends when no more merges are possible and the board is full.
- Scoring:
  - Each merge adds the new tile's value to the current score.
  - High score is saved locally (can use LocalStorage for persistence in Hook).

## Development Scripts

Common scripts can be found in [`package.json`](package.json):

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  }
}
```

Common commands:

```bash
pnpm dev     # Local development
pnpm build   # Production build
pnpm start   # Start production server
pnpm lint    # Code linting
```

## FAQ

1) Development server port occupied?
- Modify the start command: `next dev -p 3001` or close the process occupying port 3000.

2) Styles not working or flickering?
- Ensure Tailwind directives are imported in [`app/globals.css`](app/globals.css) and not incorrectly overridden.

3) Mobile swipe not responsive?
- Check if touch event/threshold handling logic is reasonably set in [`hooks/useGame2048.tsx`](hooks/useGame2048.tsx).

4) Build failure or type errors?
- Run `pnpm lint` and `pnpm build` to see detailed errors; fix types or dependency versions according to prompts.

## Deployment

- Vercel one-click deployment: Import repository directly, framework automatically recognizes Next.js.
- Other platforms: Ensure `build` and `start` scripts are available, Node runtime >= 18.

Reference:
- Next.js official deployment docs: https://nextjs.org/docs/app/building-your-application/deploying

## License

This project uses MIT license by default (if changes are needed, please add LICENSE in root directory and update this section).