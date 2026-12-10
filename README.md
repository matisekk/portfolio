# Portfolio

Personal developer portfolio of Mateusz Przewoźnik: a single-page site with a visual identity inspired by computer vision.

## Features

- Full-height sections with snap scrolling and smooth navigation
- "Tracking frame" that follows the active item, inspired by object tracking
- Interactive canvas visual: drag to reveal the image
- Dark and light mode with four accent themes
- Synthesized UI sounds (Web Audio API), can be turned off
- Reduced motion support

## Stack

React 19, TypeScript, Vite, Tailwind CSS 4, Motion, Lucide. Linting and formatting with oxlint and oxfmt.

## Getting started

Requires Node.js 22+ and pnpm.

```sh
pnpm install
pnpm dev
```

| Command          | Description                  |
| ---------------- | ---------------------------- |
| `pnpm build`     | Typecheck and build          |
| `pnpm preview`   | Preview the production build |
| `pnpm lint`      | Lint                         |
| `pnpm format`    | Format                       |
| `pnpm typecheck` | Typecheck                    |

## Structure

```
src/
  components/   sections and UI pieces
  constants/    content: projects, contact, navigation, themes
  hooks/        themes, sounds, navigation
  styles/       global CSS and theme variables
  utils/        helpers
```
