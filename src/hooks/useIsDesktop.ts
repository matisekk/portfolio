import { useSyncExternalStore } from "react";

// Matches Tailwind's `md` breakpoint.
const DESKTOP_QUERY = "(min-width: 48rem)";

const subscribe = (onChange: () => void) => {
  const mediaQuery = window.matchMedia(DESKTOP_QUERY);

  mediaQuery.addEventListener("change", onChange);

  return () => mediaQuery.removeEventListener("change", onChange);
};

const getSnapshot = () => window.matchMedia(DESKTOP_QUERY).matches;

export const useIsDesktop = () => useSyncExternalStore(subscribe, getSnapshot);
