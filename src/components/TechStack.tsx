import { TechStackMarquee } from "@/components/TechStackMarquee";

export const TechStack = () => {
  return (
    <section
      id="tech-stack"
      aria-label="Tech Stack"
      className="tech-stack-pure-black w-full bg-[#000000] text-white border-t border-white/10 py-16 sm:py-24 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 sm:mb-8">
        <div className="flex items-center justify-between pb-5 border-b border-white/10 mb-8">
          <span className="editorial-eyebrow">[ 04 // TECH STACK ]</span>
          <span className="font-mono text-xs text-[#A0A0A0] uppercase tracking-widest hidden sm:inline-block">
            TECHNOLOGIES &amp; TOOLS
          </span>
        </div>

        <h2 className="editorial-section-title text-white">
          Tech Stack
        </h2>
      </div>

      <TechStackMarquee durationSeconds={40} direction="ltr" />
    </section>
  );
};
