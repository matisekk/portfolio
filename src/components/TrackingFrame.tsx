import classNames from "classnames";
import { motion, useReducedMotion } from "motion/react";

import Typewriter from "./animations/Typewriter";

interface TrackingFrameProps {
  label?: string;
  layoutId: string;
  isLockingOn?: boolean;
}

const LOCK_DELAY = 1.1;

const CORNERS = [
  "top-0 left-0 border-t border-l",
  "top-0 right-0 border-t border-r",
  "bottom-0 left-0 border-b border-l",
  "right-0 bottom-0 border-r border-b",
];

const TrackingFrame = ({ label, layoutId, isLockingOn = false }: TrackingFrameProps) => {
  const reduceMotion = useReducedMotion();
  const transition = reduceMotion
    ? { duration: 0 }
    : ({ type: "spring", stiffness: 260, damping: 30 } as const);

  return (
    <motion.span
      aria-hidden="true"
      layoutId={layoutId}
      transition={transition}
      className="pointer-events-none absolute inset-0"
    >
      <motion.span
        initial={isLockingOn && !reduceMotion ? { opacity: 0, scale: 1.12 } : false}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: LOCK_DELAY, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        {CORNERS.map((corner) => (
          <motion.span
            layout
            transition={transition}
            key={corner}
            className={classNames("absolute size-4 border-(--accent)", corner)}
          />
        ))}

        {label && (
          <motion.span
            layout
            transition={transition}
            className="absolute -top-2 right-6 font-mono text-[10px] tracking-[0.18em] text-(--accent)"
          >
            {isLockingOn ? (
              <Typewriter text={label} delay={LOCK_DELAY + 0.4} speed={0.05} />
            ) : (
              label
            )}
          </motion.span>
        )}
      </motion.span>
    </motion.span>
  );
};

export default TrackingFrame;
