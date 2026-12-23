import { TechStackMarquee } from "@/components/TechStackMarquee";
import { useTheme } from "@/context/ThemeContext";

export const TechStack = () => {
  const { isLight } = useTheme();

  return (
    <section
      id="tech-stack"
      aria-label="Tech Stack"
      className={`tech-stack-pure-black w-full border-t py-16 sm:py-24 relative overflow-hidden ${
        isLight
          ? "bg-white text-[#111111] border-[#E5E5E5]"
          : "bg-[#000000] text-white border-white/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 sm:mb-8">
        <div
          className={`flex items-center justify-between pb-5 border-b mb-8 ${
            isLight ? "border-[#E5E5E5]" : "border-white/10"
          }`}
        >
          <span className="editorial-eyebrow">[ 04 // TECH STACK ]</span>
          <span
            className={`font-mono text-xs uppercase tracking-widest hidden sm:inline-block ${
              isLight ? "text-[#777777]" : "text-[#A0A0A0]"
            }`}
          >
            TECHNOLOGIES &amp; TOOLS
          </span>
        </div>

        <h2
          className={`editorial-section-title ${
            isLight ? "text-[#111111]" : "text-white"
          }`}
        >
          Tech Stack
        </h2>
      </div>

      <TechStackMarquee durationSeconds={40} direction="ltr" />
    </section>
  );
};
