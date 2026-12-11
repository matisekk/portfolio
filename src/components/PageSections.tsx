import About from "./About/About";
import Contact from "./Contact/Contact";
import Projects from "./Projects/Projects";

const PageSections = () => {
  return (
    <main
      data-scroll-container
      className="fixed top-16 right-0 bottom-16 left-0 z-10 snap-y snap-mandatory overflow-y-auto overscroll-contain md:bottom-0 md:left-[40%]"
    >
      <section id="about" className="h-full snap-start snap-always">
        <About />
      </section>

      <section id="projects" className="h-full snap-start snap-always">
        <Projects />
      </section>

      <section id="contact" className="h-full snap-start snap-always">
        <Contact />
      </section>
    </main>
  );
};

export default PageSections;
