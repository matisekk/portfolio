import { flushSync } from "react-dom";

const CROSSFADE_DURATION = 250;

export const crossfade = (update: () => void) => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!("startViewTransition" in document) || prefersReducedMotion) {
    update();
    return;
  }

  const transition = document.startViewTransition(() => flushSync(update));

  void transition.ready.then(() => {
    document.documentElement.animate(
      { opacity: [0, 1] },
      {
        duration: CROSSFADE_DURATION,
        easing: "ease-out",
        pseudoElement: "::view-transition-new(root)",
      },
    );
  });
};
