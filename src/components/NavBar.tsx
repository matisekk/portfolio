import classNames from "classnames";

import { NAV_ITEMS } from "../constants/navigation";
import { useActiveSection } from "../hooks/useActiveSection";
import { useSmoothSectionNavigation } from "../hooks/useSmoothSectionNavigation";

const NavBar = () => {
  const activeSection = useActiveSection();
  const { navigateToSection } = useSmoothSectionNavigation();

  return (
    <nav className="absolute left-1/2 z-10 hidden h-full -translate-x-1/2 items-center gap-8 sm:flex">
      {NAV_ITEMS.map(({ id, label }) => {
        const isActive = id === activeSection;

        return (
          <a
            data-sound-hover
            key={id}
            href={`#${id}`}
            className={classNames(
              "relative flex h-full items-center text-sm transition-colors",
              isActive ? "text-(--foreground)" : "text-(--muted) hover:text-(--foreground)",
            )}
            onClick={(event) => navigateToSection(event, id)}
          >
            {label}

            <span
              className={classNames(
                "absolute right-0 bottom-2 left-0 h-px bg-(--accent) transition-all duration-300",
                isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0",
              )}
            />
          </a>
        );
      })}
    </nav>
  );
};

export default NavBar;
