# Code standard

Formatting is handled by oxfmt. These rules cover what it can't.

## Components
- One component per file, PascalCase file name, arrow function, default export.
- Props: `interface <Component>Props`, destructured in the signature, defaults there too.
- Feature with sub-components gets its own folder (`components/About/`).
- Split a component when it mixes unrelated concerns, not just because it is long.
- Static data (nav items, stack lists) lives outside the component; shared data in `src/constants/`.

## Hooks and utils
- Hooks: `use*.ts` in `src/hooks/`, named export, return an object when returning more than one value.
- Pure helpers: `src/utils/`, named export.
- Every effect that adds a listener, observer, timer or animation frame cleans it up.
- Don't use an effect for values that can be derived during render.

## TypeScript
- No `any`. Avoid `as` and `!`; narrow with a type guard or an early return.
- `interface` for props and object shapes, `type` for unions and derived types.
- `import type` / inline `type` for type-only imports.
- Derive types from data (`as const` + `keyof typeof`) instead of repeating them.

## Naming
- Booleans: `is*`, `has*`, `can*`. Handlers: `handle*`; callback props: `on*`.
- Module-level constants: `UPPER_SNAKE_CASE` for tuning values (durations, sizes).

## Style
- Early returns over nested conditions.
- Blank lines separate logical steps.
- Import order: external, blank line, internal.
- Comments only for non-obvious "why". Short JSX section labels (`{/* ACTIONS */}`) are fine.

## Styling
- Tailwind classes; colors only through theme variables (`text-(--accent)`), no hardcoded hex.
- Conditional classes with `classNames` (from `classnames`), not template strings.

## Accessibility and motion
- Semantic elements (`button`, `a`, `nav`, `section`).
- Icon-only buttons have `aria-label`; buttons have `type="button"`.
- Every animation respects reduced motion.
- Interactive elements that should make a hover sound get `data-sound-hover`.

## Existing code
Some files predate these rules. Fix them only when already editing that code, or when asked.
