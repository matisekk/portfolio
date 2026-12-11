import classNames from "classnames";

import type { Project } from "../../constants/projects";
import FadeIn from "../animations/FadeIn";
import TrackingFrame from "../TrackingFrame";

interface ProjectItemProps {
  project: Project;
  trackLabel: string;
  delay: number;
  isVisible: boolean;
  isActive: boolean;
  isLockingOn: boolean;
  onSelect: () => void;
}

const ProjectItem = ({
  project,
  trackLabel,
  delay,
  isVisible,
  isActive,
  isLockingOn,
  onSelect,
}: ProjectItemProps) => {
  const { title, description, stack, status } = project;

  return (
    <li data-sound-hover onPointerEnter={onSelect} className="relative p-5">
      <FadeIn delay={delay} duration={0.8} y={24} isVisible={isVisible}>
        <div
          className={classNames(
            "transition-opacity duration-300",
            isActive ? "opacity-100" : "opacity-60",
          )}
        >
          <div className="flex items-baseline justify-between gap-6">
            <h3 className="text-lg font-medium text-(--foreground)">{title}</h3>

            {status && <span className="shrink-0 font-mono text-xs text-(--muted)">{status}</span>}
          </div>

          <p className="mt-3 max-w-3xl text-sm leading-6 text-(--foreground-secondary)">
            {description}
          </p>

          <p
            className={classNames(
              "mt-3 font-mono text-xs leading-6 transition-colors duration-300",
              isActive ? "text-(--accent)" : "text-(--muted)",
            )}
          >
            {stack.join(" · ")}
          </p>
        </div>
      </FadeIn>

      {isActive && isVisible && (
        <TrackingFrame label={trackLabel} layoutId="project-frame" isLockingOn={isLockingOn} />
      )}
    </li>
  );
};

export default ProjectItem;
