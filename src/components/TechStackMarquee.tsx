import React from "react";
import { useTheme } from "@/context/ThemeContext";
import {
  SiPython,
  SiTensorflow,
  SiPytorch,
  SiHuggingface,
  SiLangchain,
  SiJavascript,
  SiTypescript,
  SiCplusplus,
  SiHtml5,
  SiCss3,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiVite,
  SiNodedotjs,
  SiExpress,
  SiDjango,
  SiFastapi,
  SiPostgresql,
  SiMongodb,
  SiMysql,
  SiFirebase,
  SiSupabase,
  SiGit,
  SiGithub,
  SiAmazonwebservices,
  SiDocker,
  SiLinux,
  SiVercel,
  SiPostman,
  SiFigma,
  SiEthereum,
  SiSolidity,
  SiSolana,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

export interface TechLogoItem {
  name: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
}

const LangGraphLogo = ({ className = "w-10 h-10" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="5.5" cy="12" r="2.75" stroke="currentColor" strokeWidth="1.9" />
    <circle cx="18.5" cy="5.5" r="2.75" stroke="currentColor" strokeWidth="1.9" />
    <circle cx="18.5" cy="18.5" r="2.75" stroke="currentColor" strokeWidth="1.9" />
    <path
      d="M8.1 10.7L15.9 6.8M8.1 13.3L15.9 17.2M18.5 8.25V15.75"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
  </svg>
);

const HardhatLogo = ({ className = "w-10 h-10" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M4.5 14.5C4.5 10.1 7.8 6.5 12 6.5C16.2 6.5 19.5 10.1 19.5 14.5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M10 6.8V13M14 6.8V13M3 15.5H21"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M5 17.8H19"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      opacity="0.7"
    />
  </svg>
);

const FoundryLogo = ({ className = "w-10 h-10" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M4 9H17L20.5 6.5V11.5L16.5 13H9.5L8 16.5H16.5V19H5.5L7.5 13H4V9Z"
      fill="currentColor"
    />
  </svg>
);

const MetaMaskLogo = ({ className = "w-10 h-10" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M20.5 3.5L13.5 8.8L14.8 5.7L20.5 3.5Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M3.5 3.5L10.4 8.9L9.2 5.7L3.5 3.5Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M17.8 15.8L15.9 18.7L19.9 19.8L21 15.9L17.8 15.8ZM3 15.9L4.1 19.8L8.1 18.7L6.2 15.8L3 15.9Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M8.1 18.7L10.5 17.5L8.7 15.9L8.1 18.7ZM15.9 18.7L15.3 15.9L13.5 17.5L15.9 18.7Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M6.2 15.8L10.4 8.9L13.6 8.9L17.8 15.8L13.5 17.5H10.5L6.2 15.8Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);

export const TECH_STACK_LOGOS: TechLogoItem[] = [
  // AI & Machine Learning
  { name: "Python", icon: SiPython },
  { name: "TensorFlow", icon: SiTensorflow },
  { name: "PyTorch", icon: SiPytorch },
  { name: "Hugging Face", icon: SiHuggingface },
  { name: "LangChain", icon: SiLangchain },
  { name: "LangGraph", icon: LangGraphLogo },
  // Programming Languages (Python deduplicated)
  { name: "JavaScript", icon: SiJavascript },
  { name: "TypeScript", icon: SiTypescript },
  { name: "C++", icon: SiCplusplus },
  { name: "HTML5", icon: SiHtml5 },
  { name: "CSS3", icon: SiCss3 },
  // Frontend Development
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Vite", icon: SiVite },
  // Backend Development
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Express.js", icon: SiExpress },
  { name: "Django", icon: SiDjango },
  { name: "FastAPI", icon: SiFastapi },
  // Database & Storage
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "MongoDB", icon: SiMongodb },
  { name: "MySQL", icon: SiMysql },
  { name: "Firebase", icon: SiFirebase },
  { name: "Supabase", icon: SiSupabase },
  // DevOps & Cloud
  { name: "Git", icon: SiGit },
  { name: "GitHub", icon: SiGithub },
  { name: "AWS", icon: SiAmazonwebservices },
  { name: "Docker", icon: SiDocker },
  { name: "Linux", icon: SiLinux },
  { name: "Vercel", icon: SiVercel },
  // Development Tools
  { name: "VS Code", icon: VscVscode },
  { name: "Postman", icon: SiPostman },
  { name: "Figma", icon: SiFigma },
  // Web3 & Blockchain
  { name: "Ethereum", icon: SiEthereum },
  { name: "Solidity", icon: SiSolidity },
  { name: "Hardhat", icon: HardhatLogo },
  { name: "Foundry", icon: FoundryLogo },
  { name: "MetaMask", icon: MetaMaskLogo },
  { name: "Solana", icon: SiSolana },
];

interface TechStackMarqueeProps {
  items?: TechLogoItem[];
  durationSeconds?: number;
  direction?: "ltr" | "rtl";
}

export const TechStackMarquee = ({
  items = TECH_STACK_LOGOS,
  durationSeconds = 40,
  direction = "ltr",
}: TechStackMarqueeProps) => {
  const { isLight } = useTheme();

  const renderSequence = (sequenceKey: string, isDuplicate: boolean) => (
    <div
      key={sequenceKey}
      aria-hidden={isDuplicate}
      className="flex items-center gap-10 sm:gap-14 lg:gap-16 pr-10 sm:pr-14 lg:pr-16 shrink-0"
    >
      {items.map((tech) => {
        const Icon = tech.icon;
        return (
          <div
            key={`${sequenceKey}-${tech.name}`}
            tabIndex={isDuplicate ? -1 : 0}
            aria-label={isDuplicate ? undefined : tech.name}
            className="group/logo relative flex items-center justify-center shrink-0 py-7 focus:outline-none"
          >
            <Icon
              aria-hidden
              className={`w-8 h-8 sm:w-9 sm:h-9 md:w-12 md:h-12 lg:w-[50px] lg:h-[50px] transition-all duration-300 ease-out group-hover/logo:opacity-100 group-hover/logo:scale-110 group-focus-visible/logo:opacity-100 group-focus-visible/logo:scale-110 ${
                isLight
                  ? "text-[#111111] opacity-75 group-hover/logo:text-[#2563EB] group-hover/logo:drop-shadow-[0_4px_12px_rgba(37,99,235,0.22)] group-focus-visible/logo:text-[#2563EB]"
                  : "text-[#E5E5E5] opacity-80 group-hover/logo:text-white group-hover/logo:drop-shadow-[0_0_10px_rgba(255,255,255,0.35)] group-focus-visible/logo:text-white"
              }`}
            />
            <span
              role="tooltip"
              className={`pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 translate-y-1 opacity-0 group-hover/logo:opacity-100 group-hover/logo:translate-y-0 group-focus-visible/logo:opacity-100 group-focus-visible/logo:translate-y-0 transition-all duration-200 px-2.5 py-1 rounded-md border font-mono text-[11px] font-medium whitespace-nowrap z-20 ${
                isLight
                  ? "bg-[#111111] border-[#111111] text-white shadow-[0_8px_20px_rgba(17,17,17,0.18)]"
                  : "bg-[#111111] border-white/15 text-white shadow-[0_8px_20px_rgba(0,0,0,0.85)]"
              }`}
            >
              {tech.name}
            </span>
          </div>
        );
      })}
    </div>
  );

  return (
    <div
      className="tech-marquee-viewport relative w-full overflow-hidden py-8 sm:py-10"
      aria-label="Technology stack logo marquee"
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 w-14 sm:w-28 bg-gradient-to-r to-transparent z-10 ${
          isLight ? "from-[#FFFFFF]" : "from-[#000000]"
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 w-14 sm:w-28 bg-gradient-to-l to-transparent z-10 ${
          isLight ? "from-[#FFFFFF]" : "from-[#000000]"
        }`}
      />

      <div
        className={`tech-marquee-track ${
          direction === "ltr" ? "tech-marquee-track-ltr" : ""
        }`}
        style={{ animationDuration: `${durationSeconds}s` }}
      >
        {renderSequence("seq-primary", false)}
        {renderSequence("seq-clone", true)}
      </div>
    </div>
  );
};
