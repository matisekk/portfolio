import { ArrowUpRight, Download } from "lucide-react";
import { useInView } from "motion/react";
import { useRef } from "react";

import { CV_PATH, EMAIL, SOCIAL_LINKS } from "../../constants/contact";
import FadeIn from "../animations/FadeIn";
import TrackingFrame from "../TrackingFrame";

import CopyButton from "./CopyButton";

const LINK_CLASSES =
  "flex items-center gap-1.5 text-sm font-medium text-(--foreground-secondary) transition-colors duration-200 hover:text-(--accent)";

const Contact = () => {
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { once: true, amount: 0.6 });

  return (
    <div className="flex h-full w-full items-center px-6 md:px-10 xl:px-14 2xl:px-20">
      <div ref={contentRef} className="w-full">
        <FadeIn delay={0.25} isVisible={isInView}>
          <h2 className="mb-6 font-mono text-[12px] font-medium tracking-[0.18em] text-(--accent) uppercase">
            Contact
          </h2>
        </FadeIn>

        <FadeIn delay={0.45} duration={0.8} y={24} isVisible={isInView}>
          <p className="text-2xl font-medium text-(--foreground)">Let's build something.</p>

          <p className="mt-3 max-w-xl text-sm leading-6 text-(--foreground-secondary)">
            Open to opportunities. The fastest way to reach me is email.
          </p>
        </FadeIn>

        <div className="relative mt-8">
          <FadeIn
            delay={0.75}
            duration={0.8}
            y={24}
            isVisible={isInView}
            className="flex flex-wrap items-center justify-center gap-4 p-5 md:justify-between"
          >
            <a
              data-sound-hover
              href={`mailto:${EMAIL}`}
              className="text-lg font-medium break-all text-(--foreground) transition-colors duration-200 hover:text-(--accent)"
            >
              {EMAIL}
            </a>

            <div className="flex w-full justify-center md:w-auto">
              <CopyButton value={EMAIL} />
            </div>
          </FadeIn>

          {isInView && <TrackingFrame label="TRACK 03" layoutId="contact-frame" isLockingOn />}
        </div>

        <FadeIn
          delay={1.05}
          duration={0.8}
          y={24}
          isVisible={isInView}
          className="mt-8 flex flex-wrap items-center gap-8 px-5"
        >
          {SOCIAL_LINKS.map(({ label, href }) => (
            <a
              data-sound-hover
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className={LINK_CLASSES}
            >
              {label}
              <ArrowUpRight size={15} strokeWidth={1.8} />
            </a>
          ))}

          <a data-sound-hover href={CV_PATH} download className={LINK_CLASSES}>
            Download CV
            <Download size={15} strokeWidth={1.8} />
          </a>
        </FadeIn>
      </div>
    </div>
  );
};

export default Contact;
