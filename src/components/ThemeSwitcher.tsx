import classNames from "classnames";
import { motion, useReducedMotion } from "motion/react";
import { type CSSProperties, type MouseEvent, useEffect, useRef, useState } from "react";

import { themes, type AccentTheme } from "../constants/themes";
import { useIsDesktop } from "../hooks/useIsDesktop";

import { animateAccentTransition } from "../utils/animateAccentTransition";
import { crossfade } from "../utils/crossfade";

interface ThemeSwitcherProps {
  value: AccentTheme;
  onChange: (theme: AccentTheme) => void;
}

const transition = {
  duration: 0.3,
  ease: [0.22, 1, 0.36, 1] as const,
};

const ThemeSwitcher = ({ value, onChange }: ThemeSwitcherProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const switcherRef = useRef<HTMLDivElement>(null);

  const isDesktop = useIsDesktop();
  const shouldReduceMotion = useReducedMotion();

  const [themeOrder, setThemeOrder] = useState<AccentTheme[]>(() => {
    const keys = Object.keys(themes) as AccentTheme[];

    return [...keys.filter((theme) => theme !== value), value];
  });

  const handleThemeChange = (theme: AccentTheme, event: MouseEvent<HTMLButtonElement>) => {
    if (theme === value) {
      return;
    }

    const applyChange = () => {
      /*
       * Keep your existing animated ordering.
       */
      setThemeOrder((current) => {
        const next = [...current];

        const activeIndex = next.indexOf(value);

        const selectedIndex = next.indexOf(theme);

        [next[activeIndex], next[selectedIndex]] = [next[selectedIndex], next[activeIndex]];

        return next;
      });

      onChange(theme);
    };

    if (!isDesktop) {
      crossfade(applyChange);
      return;
    }

    /*
     * Color wash starts exactly where
     * the user clicked.
     */
    animateAccentTransition(event.clientX, event.clientY, themes[theme].color);

    applyChange();
  };

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleClickOutside = (event: PointerEvent) => {
      if (switcherRef.current && !switcherRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div
      ref={switcherRef}
      onPointerEnter={(event) => event.pointerType === "mouse" && setIsOpen(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setIsOpen(false)}
      className="fixed bottom-3 left-6 z-50 flex flex-row-reverse md:bottom-8 md:left-8 md:flex-col"
    >
      {themeOrder.map((themeKey) => {
        const theme = themes[themeKey];

        const isActive = themeKey === value;

        const isVisible = isActive || isOpen;

        return (
          <motion.div
            key={themeKey}
            initial={false}
            layout="position"
            animate={{
              height: !isDesktop || isVisible ? 40 : 0,

              width: isDesktop || isVisible ? "auto" : 0,

              marginBottom: isDesktop && !isActive && isOpen ? 8 : 0,

              marginLeft: !isDesktop && !isActive && isOpen ? 8 : 0,

              opacity: isVisible ? 1 : 0,
            }}
            transition={shouldReduceMotion ? { duration: 0 } : transition}
            className="overflow-hidden pr-2"
            style={{
              pointerEvents: isVisible ? "auto" : "none",
            }}
          >
            <motion.button
              data-sound-hover
              type="button"
              onClick={(event) => {
                if (isActive) {
                  setIsOpen((previous) => !previous);

                  return;
                }

                handleThemeChange(themeKey, event);
              }}
              whileHover={shouldReduceMotion ? undefined : { x: 4 }}
              transition={{
                duration: 0.2,
              }}
              className="group flex h-10 items-center gap-4 whitespace-nowrap"
            >
              <span
                className={`w-px shrink-0 transition-all duration-200 ${
                  isActive
                    ? "h-10 opacity-100"
                    : "h-8 opacity-60 group-hover:h-10 group-hover:opacity-100"
                }`}
                style={{
                  backgroundColor: theme.color,
                }}
              />

              <span
                className={classNames(
                  "text-sm tracking-wide transition-colors duration-200",
                  isActive
                    ? "text-(--accent) md:text-(--theme-color)"
                    : "text-(--muted) group-hover:text-(--foreground)",
                )}
                style={{ "--theme-color": theme.color } as CSSProperties}
              >
                {theme.name}
              </span>
            </motion.button>
          </motion.div>
        );
      })}
    </div>
  );
};

export default ThemeSwitcher;
