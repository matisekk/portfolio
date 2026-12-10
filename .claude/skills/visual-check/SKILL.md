---
name: visual-check
description: Visually verify the portfolio in a real browser across dark/light, all accent themes and mobile/desktop widths. Use after UI or styling changes, or when asked to check how the site looks.
---

# Visual check

Uses the `chrome-devtools` MCP tools. Don't edit source files during the check.

1. Start `pnpm dev --port 5199 --strictPort` in the background, wait for the ready line.
2. Open `http://localhost:5199` in an isolated context.
3. Viewports: desktop `1440x900`, mobile `390x844` (emulate with touch).
4. For each viewport, screenshot:
   - dark and light mode (button "Switch to light mode" / "Switch to dark mode")
   - accents Grove, Tide, Flow, Frost (buttons in the bottom-left switcher; click the active one to open it)
   - sections `#about`, `#projects`, `#contact` (once, in the default theme)
   - If the change touches one area only, check just the affected combinations.
5. About animations take about 9 s. Wait before screenshotting that section.
6. Save screenshots to the session scratchpad, never into the repo.
7. Look for: overflow or horizontal scroll, overlapping or clipped elements, low contrast, accent not applied, console errors.
8. Stop the dev server.

Report only problems found (viewport, mode, accent, section), plus what was not checked.
