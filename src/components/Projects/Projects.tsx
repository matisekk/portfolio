import { useInView } from "motion/react";
import { useRef, useState } from "react";

import { projects } from "../../constants/projects";

import FadeIn from "../animations/FadeIn";

import ProjectItem from "./ProjectItem";

const Projects = () => {
  const listRef = useRef<HTMLUListElement>(null);
  const isInView = useInView(listRef, { once: true, amount: 0.6 });

  const [activeId, setActiveId] = useState(projects[0].id);
  const [hasSwitched, setHasSwitched] = useState(false);

  const handleSelect = (id: string) => {
    if (id === activeId) {
      return;
    }

    setActiveId(id);
    setHasSwitched(true);
  };

  return (
    <div className="flex h-full w-full items-center px-6 md:px-10 xl:px-14 2xl:px-20">
      <div className="w-full max-w-3xl">
        <FadeIn delay={0.25} isVisible={isInView}>
          <h2 className="mb-6 font-mono text-[12px] font-medium tracking-[0.18em] text-(--accent) uppercase">
            Projects
          </h2>
        </FadeIn>

        <ul ref={listRef} className="space-y-4">
          {projects.map((project, index) => (
            <ProjectItem
              key={project.id}
              project={project}
              trackLabel={`TRACK ${String(index + 1).padStart(2, "0")}`}
              delay={0.45 + index * 0.3}
              isVisible={isInView}
              isActive={project.id === activeId}
              isLockingOn={!hasSwitched}
              onSelect={() => handleSelect(project.id)}
            />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Projects;
