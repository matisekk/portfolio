# portfolio

Personal developer portfolio of Mateusz Przewoźnik (target domain: mateuszprzewoznik.dev). Not deployed yet.

## Stack

- Vite 8, React 19, TypeScript, Tailwind CSS 4 (`@tailwindcss/vite`), `motion` for animations, `lucide-react` icons.
- Fonts: Space Grotesk + IBM Plex Mono (Geist also installed).
- Package manager: **pnpm** (one lockfile: `pnpm-lock.yaml`). Don't use npm or yarn here.

## Commands

- `pnpm dev`: dev server
- `pnpm build`: typecheck + production build
- `pnpm lint` / `pnpm lint:fix`: oxlint
- `pnpm format` / `pnpm format:check`: oxfmt (printWidth 100, double quotes, trailing commas, sorts Tailwind classes)
- `pnpm typecheck`

Before finishing a change, run `pnpm lint`, `pnpm format:check` and `pnpm typecheck`, and report the results.

## Structure

- `src/components/`: UI sections and pieces; `src/components/animations/` holds reusable animation components (FadeIn, Typewriter, AnimatedDivider, AnimatedStack). Reuse them before writing new animation code.
- `src/hooks/`: theme, sounds, active section, smooth navigation.
- `src/constants/themes.ts`: accent themes (green/teal/orange/blue) and their background images in `public/themes/`.
- `src/utils/`: helpers (accent transition, UI sounds). `src/styles/`: global CSS and theme variables.

## Conventions

- Components are arrow functions with a default export; props typed with an `interface`.
- Respect `useReducedMotion()` in every animation.
- Use Tailwind classes; join conditional classes with `classnames`.
- Conventional commits: `feat:`, `fix:`, `refactor:`, `style:`, `chore:`, `docs:`, `test:`, `perf:`, `build:`, `ci:`.

## Design direction

- Minimalist single-page site, subtle backgrounds, unobtrusive navigation on the right side.
- Own identity inspired by computer vision (YOLO / DeepSORT, clean/grid/vision background modes). Avoid a generic Vercel-like look and don't copy distinctive features of other sites.
- The About section is about personality, not a repeat of the skills list.

## Notes

- `README.md` is still the default Vite template; update it when the project gets closer to deployment.
