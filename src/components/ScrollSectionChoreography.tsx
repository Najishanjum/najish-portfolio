import { ReactNode, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollSectionChoreographyProps {
  children: ReactNode;
  isReady?: boolean;
}

/**
 * Coordinates section-by-section GSAP ScrollTrigger reveals as the user scrolls down:
 * 1) Section eyebrow & headings animate with a subtle font-tracking + blur-to-crisp upward glide.
 * 2) Supporting paragraphs follow sequentially.
 * 3) Visuals, cards, and media panels appear one by one.
 */
export const ScrollSectionChoreography = ({
  children,
  isReady = true,
}: ScrollSectionChoreographyProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isReady || !containerRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const root = containerRef.current;

    const ctx = gsap.context(() => {
      const sections = Array.from(
        root.querySelectorAll<HTMLElement>(":scope > section, :scope > footer")
      );

      sections.forEach((section) => {
        // 0. Section divider line sweep (top marker border)
        const dividerRow = section.querySelector<HTMLElement>(
          ".border-b.pb-6, .border-b.pb-5"
        );

        // 1. Font / text reveal targets (eyebrows, headlines, descriptions)
        const eyebrows = Array.from(
          section.querySelectorAll<HTMLElement>(".editorial-eyebrow, [data-reveal-item]")
        );
        const headings = Array.from(
          section.querySelectorAll<HTMLElement>(
            "h2, .editorial-section-title, h3"
          )
        ).slice(0, 6);
        const paragraphs = Array.from(
          section.querySelectorAll<HTMLElement>(
            ".editorial-section-title + p, h2 + p, .space-y-5 > p"
          )
        ).slice(0, 6);

        // 2. Visual blocks & cards (exclude marquee internals so infinite loop stays smooth)
        const visuals = Array.from(
          section.querySelectorAll<HTMLElement>(
            "article, .editorial-panel, .grid > div:not(.tech-marquee-viewport *), iframe, .aspect-video, .aspect-\\[4\\/5\\]"
          )
        )
          .filter((el) => !el.closest(".tech-marquee-viewport"))
          .slice(0, 14);

        const textQueue = Array.from(
          new Set([...eyebrows, ...headings, ...paragraphs])
        ).filter((el) => !el.closest(".tech-marquee-viewport"));

        const visualQueue = visuals.filter(
          (el) => !textQueue.includes(el)
        );

        if (textQueue.length === 0 && visualQueue.length === 0 && !dividerRow) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 84%",
            once: true,
          },
        });

        if (dividerRow) {
          tl.fromTo(
            dividerRow,
            { scaleX: 0.92, opacity: 0 },
            {
              scaleX: 1,
              opacity: 1,
              duration: 0.6,
              ease: "power2.out",
              transformOrigin: "left center",
              clearProps: "transform",
            },
            0
          );
        }

        if (textQueue.length > 0) {
          tl.fromTo(
            textQueue,
            {
              opacity: 0,
              y: 22,
              filter: "blur(5px)",
            },
            {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 0.72,
              stagger: 0.085,
              ease: "power3.out",
              clearProps: "transform,filter",
            },
            0
          );
        }

        if (visualQueue.length > 0) {
          tl.fromTo(
            visualQueue,
            {
              opacity: 0,
              y: 28,
              scale: 0.975,
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.75,
              stagger: 0.09,
              ease: "power3.out",
              clearProps: "transform",
            },
            textQueue.length > 0 ? 0.18 : 0
          );
        }
      });

      ScrollTrigger.refresh();
    }, containerRef);

    return () => ctx.revert();
  }, [isReady]);

  return <div ref={containerRef}>{children}</div>;
};
