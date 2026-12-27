import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, Github, Linkedin, Play, Download } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useTheme } from "@/context/ThemeContext";
import { usePWA } from "@/context/PWAContext";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "Certificates", href: "/certificates", isRoute: true },
  { label: "Hackathons", href: "/hackathons", isRoute: true },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { icon: Github, href: "https://github.com/Najishanjum", label: "GitHub" },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/md-najish-anjum-044078328",
    label: "LinkedIn",
  },
];

interface NavigationProps {
  onReplayIntro?: () => void;
}

export const Navigation = ({ onReplayIntro }: NavigationProps) => {
  const { isLight } = useTheme();
  const { canInstall, isStandalone, promptInstall } = usePWA();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const sections = [
        "about",
        "projects",
        "experience",
        "tech-stack",
        "contact",
      ];
      const current = sections.find((sec) => {
        const el = document.getElementById(sec);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 200 && rect.bottom >= 200;
        }
        return false;
      });
      if (current) setActiveSection(`#${current}`);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    if (href.startsWith("/")) {
      setIsMobileMenuOpen(false);
      return;
    }
    if (location.pathname !== "/") {
      navigate("/" + href);
      setIsMobileMenuOpen(false);
      return;
    }
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
      setActiveSection(href);
    }
  };

  return (
    <>
      {/* Sticky Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? isLight
              ? "bg-[#FAFAF8]/85 backdrop-blur-xl border-b border-[#E5E5E5] pb-3.5 shadow-[0_6px_25px_-12px_rgba(17,17,17,0.08)]"
              : "bg-[#050505]/90 backdrop-blur-xl border-b border-[#252830] pb-3.5"
            : "bg-transparent pb-5"
        }`}
        style={{
          paddingTop: isScrolled
            ? "calc(0.875rem + env(safe-area-inset-top, 0px))"
            : "calc(1.25rem + env(safe-area-inset-top, 0px))",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo / Brand Mark */}
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                if (location.pathname !== "/") {
                  navigate("/");
                } else {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className="flex items-center gap-2 group cursor-pointer"
              aria-label="Najish Anjum - Home"
            >
              <div
                className={`flex items-center font-grotesk font-bold tracking-tight text-2xl transition-colors ${
                  isLight
                    ? "text-[#111111] group-hover:text-[#2563EB]"
                    : "text-white group-hover:text-[#A0A0A0]"
                }`}
              >
                <span>&lt;NA</span>
                <span
                  className={`ml-0.5 ${
                    isLight ? "text-[#2563EB]" : "text-[#A0A0A0]"
                  }`}
                >
                  /&gt;
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
              {navItems.map((item) => {
                const isActive = item.isRoute
                  ? location.pathname === item.href
                  : activeSection === item.href;

                const linkClasses = `relative py-1 text-xs font-mono font-semibold uppercase tracking-wider transition-colors duration-200 ${
                  isLight
                    ? isActive
                      ? "text-[#111111]"
                      : "text-[#777777] hover:text-[#111111]"
                    : isActive
                      ? "text-white"
                      : "text-[#A0A0A0] hover:text-white"
                }`;

                return item.isRoute ? (
                  <Link
                    key={item.label}
                    to={item.href}
                    className={linkClasses}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 320,
                          damping: 28,
                        }}
                        className={`absolute -bottom-1.5 left-0 right-0 h-[1.5px] rounded-full ${
                          isLight ? "bg-[#2563EB]" : "bg-white"
                        }`}
                      />
                    )}
                  </Link>
                ) : (
                  <button
                    key={item.label}
                    onClick={() => scrollToSection(item.href)}
                    className={linkClasses}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 320,
                          damping: 28,
                        }}
                        className={`absolute -bottom-1.5 left-0 right-0 h-[1.5px] rounded-full ${
                          isLight ? "bg-[#2563EB]" : "bg-white"
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Header Right CTAs + Theme Toggle */}
            <div className="hidden md:flex items-center gap-2.5">
              {onReplayIntro && (
                <button
                  onClick={onReplayIntro}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-mono font-medium transition-colors ${
                    isLight
                      ? "border-[#E5E5E5] bg-white text-[#454545] hover:text-[#111111] hover:border-[#2563EB]"
                      : "border-[#1A1A1A] bg-[#080808]/80 text-[#A0A0A0] hover:text-white hover:border-[#383838]"
                  }`}
                  title="Replay intro animation"
                >
                  <Play
                    className={`w-3 h-3 fill-current ${
                      isLight ? "text-[#2563EB]" : "text-white"
                    }`}
                  />
                  <span>INTRO</span>
                </button>
              )}

              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={`w-9 h-9 flex items-center justify-center rounded-full border transition-all ${
                    isLight
                      ? "border-[#E5E5E5] bg-white text-[#454545] hover:text-[#2563EB] hover:border-[#2563EB]"
                      : "border-[#1A1A1A] bg-[#080808]/80 text-[#A0A0A0] hover:text-white hover:border-[#383838]"
                  }`}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}

              {canInstall && !isStandalone && (
                <button
                  type="button"
                  onClick={() => void promptInstall()}
                  aria-label="Install App"
                  title="Install App"
                  className={`w-9 h-9 flex items-center justify-center rounded-full border transition-all cursor-pointer ${
                    isLight
                      ? "border-[#E5E5E5] bg-white text-[#454545] hover:text-[#2563EB] hover:border-[#2563EB]"
                      : "border-[#1A1A1A] bg-[#080808]/80 text-[#A0A0A0] hover:text-white hover:border-[#383838]"
                  }`}
                >
                  <Download className="h-4 w-4" />
                </button>
              )}

              <ThemeToggle />

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("#contact");
                }}
                className={`light-dark-pill flex items-center gap-1.5 px-4 py-2 text-xs font-grotesk font-bold uppercase tracking-wider rounded-full transition-all cursor-pointer ${
                  isLight
                    ? "bg-[#111111] text-white hover:bg-[#2563EB] shadow-[0_8px_20px_-6px_rgba(17,17,17,0.28)]"
                    : "bg-white text-[#050505] hover:bg-[#F2F2F2] shadow-[0_2px_18px_rgba(255,255,255,0.2)]"
                }`}
              >
                <span>LET'S TALK</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Mobile Controls + Theme Toggle */}
            <div className="flex items-center gap-2 lg:hidden">
              {canInstall && !isStandalone && (
                <button
                  type="button"
                  onClick={() => void promptInstall()}
                  aria-label="Install App"
                  title="Install App"
                  className={`w-9 h-9 flex items-center justify-center rounded-full border transition-colors cursor-pointer ${
                    isLight
                      ? "border-[#E5E5E5] bg-white text-[#111111] hover:border-[#2563EB] hover:text-[#2563EB]"
                      : "border-[#252830] bg-[#0B0D10] text-white hover:border-[#246BFD]"
                  }`}
                >
                  <Download className="h-4 w-4" />
                </button>
              )}

              <ThemeToggle />

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("#contact");
                }}
                className={`light-dark-pill px-3 py-1.5 text-[11px] font-grotesk font-bold uppercase tracking-wider rounded-full ${
                  isLight
                    ? "bg-[#111111] text-white"
                    : "bg-white text-[#050505]"
                }`}
              >
                CONTACT
              </a>

              <button
                className={`w-10 h-10 flex items-center justify-center rounded-full border transition-colors ${
                  isLight
                    ? "border-[#E5E5E5] bg-white text-[#111111] hover:border-[#2563EB]"
                    : "border-[#252830] bg-[#0B0D10] text-white hover:border-[#246BFD]"
                }`}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              >
                {isMobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className={`fixed inset-0 z-40 lg:hidden pt-24 pb-8 px-6 flex flex-col justify-between overflow-y-auto backdrop-blur-2xl ${
              isLight
                ? "bg-[#FAFAF8]/95 text-[#111111]"
                : "bg-[#050505]/95 text-white"
            }`}
          >
            <div className="space-y-1">
              <p
                className={`font-mono text-xs uppercase tracking-widest mb-4 ${
                  isLight ? "text-[#2563EB]" : "text-[#246BFD]"
                }`}
              >
                [ NAVIGATION ]
              </p>
              {navItems.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  {item.isRoute ? (
                    <Link
                      to={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center justify-between py-3.5 border-b font-display text-2xl tracking-tight transition-colors ${
                        isLight
                          ? "border-[#E5E5E5] text-[#111111] hover:text-[#2563EB]"
                          : "border-[#252830] text-white hover:text-[#246BFD]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight
                        className={`w-5 h-5 ${
                          isLight ? "text-[#777777]" : "text-[#9A9CA3]"
                        }`}
                      />
                    </Link>
                  ) : (
                    <button
                      onClick={() => scrollToSection(item.href)}
                      className={`w-full flex items-center justify-between py-3.5 border-b font-display text-2xl tracking-tight transition-colors text-left ${
                        isLight
                          ? "border-[#E5E5E5] text-[#111111] hover:text-[#2563EB]"
                          : "border-[#252830] text-white hover:text-[#246BFD]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight
                        className={`w-5 h-5 ${
                          isLight ? "text-[#777777]" : "text-[#9A9CA3]"
                        }`}
                      />
                    </button>
                  )}
                </motion.div>
              ))}
            </div>

            <div
              className={`pt-8 border-t space-y-4 ${
                isLight ? "border-[#E5E5E5]" : "border-[#252830]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-mono text-xs ${
                    isLight ? "text-[#777777]" : "text-[#9A9CA3]"
                  }`}
                >
                  CONNECT WITH ME
                </span>
                <div className="flex items-center gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors ${
                        isLight
                          ? "border-[#E5E5E5] bg-white text-[#111111] hover:border-[#2563EB] hover:text-[#2563EB]"
                          : "border-[#252830] bg-[#0B0D10] text-white hover:border-[#246BFD]"
                      }`}
                    >
                      <social.icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>

              {canInstall && !isStandalone && (
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    void promptInstall();
                  }}
                  className={`w-full py-3 text-xs font-mono font-bold uppercase tracking-wider rounded-xl border flex items-center justify-center gap-2 cursor-pointer ${
                    isLight
                      ? "border-[#2563EB]/40 bg-[#2563EB]/10 text-[#2563EB] hover:bg-[#2563EB] hover:text-white"
                      : "border-[#246BFD]/50 bg-[#246BFD]/10 text-[#4D8DFF] hover:bg-[#246BFD] hover:text-white"
                  }`}
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>INSTALL APP</span>
                </button>
              )}

              {onReplayIntro && (
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onReplayIntro();
                  }}
                  className={`w-full py-3 text-xs font-mono font-bold uppercase tracking-wider rounded-xl border flex items-center justify-center gap-2 ${
                    isLight
                      ? "border-[#E5E5E5] bg-white text-[#454545] hover:text-[#111111] hover:border-[#2563EB]"
                      : "border-[#252830] bg-[#0B0D10] text-[#9A9CA3] hover:text-white hover:border-[#246BFD]"
                  }`}
                >
                  <Play
                    className={`w-3.5 h-3.5 fill-current ${
                      isLight ? "text-[#2563EB]" : "text-[#246BFD]"
                    }`}
                  />
                  <span>REPLAY INTRO</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
