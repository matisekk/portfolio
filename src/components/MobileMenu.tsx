import classNames from "classnames";
import { MenuIcon, XIcon } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { NAV_ITEMS } from "../constants/navigation";
import { useActiveSection } from "../hooks/useActiveSection";
import { useSmoothSectionNavigation } from "../hooks/useSmoothSectionNavigation";
import { playNavigationClickSound } from "../utils/uiSounds";

import FadeIn from "./animations/FadeIn";
import TrackingFrame from "./TrackingFrame";

const MobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  const reduceMotion = useReducedMotion();
  const activeSection = useActiveSection();
  const { navigateToSection } = useSmoothSectionNavigation();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleToggle = () => {
    playNavigationClickSound();
    setIsOpen((previous) => !previous);
  };

  const Icon = isOpen ? XIcon : MenuIcon;
  const transition = { duration: reduceMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] } as const;

  return (
    <div className="sm:hidden">
      <button
        data-sound-hover
        type="button"
        className="flex cursor-pointer items-center justify-center"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        onClick={handleToggle}
      >
        <Icon size={20} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* BACKDROP */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={transition}
              onClick={() => setIsOpen(false)}
              className="fixed inset-x-0 top-16 bottom-0 bg-black/50"
            />

            {/* PANEL */}
            <motion.nav
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={transition}
              className="absolute inset-x-0 top-full border-b border-(--border) bg-(--background) px-5 py-4"
            >
              <ul className="space-y-2">
                {NAV_ITEMS.map(({ id, label }, index) => {
                  const isActive = id === activeSection;

                  return (
                    <li key={id} className="relative">
                      <FadeIn delay={0.05 + index * 0.06} duration={0.3}>
                        <a
                          href={`#${id}`}
                          aria-current={isActive ? "location" : undefined}
                          onClick={(event) => {
                            navigateToSection(event, id);
                            setIsOpen(false);
                          }}
                          className={classNames(
                            "flex items-center gap-4 px-4 py-3",
                            isActive ? "text-(--foreground)" : "text-(--muted)",
                          )}
                        >
                          <span className="font-mono text-xs text-(--accent)">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          {label}
                        </a>
                      </FadeIn>

                      {isActive && <TrackingFrame layoutId="menu-frame" />}
                    </li>
                  );
                })}
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MobileMenu;
