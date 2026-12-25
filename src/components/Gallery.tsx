import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Grid, Layers, Maximize2 } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

// Import gallery images
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";
import gallery7 from "@/assets/gallery-7.jpg";
import gallery8 from "@/assets/gallery-8.jpg";
import gallery9 from "@/assets/gallery-9.jpg";
import gallery10 from "@/assets/gallery-10.jpg";
import gallery11 from "@/assets/gallery-11.jpg";
import gallery12 from "@/assets/gallery-12.jpg";
import gallery14 from "@/assets/gallery-14.jpg";
import gallery15 from "@/assets/gallery-15.jpg";
import gallery16 from "@/assets/gallery-16.jpg";
import gallery17 from "@/assets/gallery-17.jpg";
import gallery18 from "@/assets/gallery-18.jpg";
import gallery19 from "@/assets/gallery-19.jpg";
import gallery20 from "@/assets/gallery-20.jpg";
import gallery21 from "@/assets/gallery-21.jpg";
import gallery22 from "@/assets/gallery-22.jpg";
import gallery23 from "@/assets/gallery-23.jpg";
import gallery25 from "@/assets/gallery-25.jpg";
import gallery27 from "@/assets/gallery-27.jpg";
import gallery28 from "@/assets/gallery-28.jpg";
import gallery29 from "@/assets/gallery-29.jpg";
import gallery30 from "@/assets/gallery-30.jpg";
import gallery31 from "@/assets/gallery-31.jpg";
import gallery32 from "@/assets/gallery-32.jpg";
import gallery33 from "@/assets/gallery-33.jpg";
import gallery34 from "@/assets/gallery-34.jpg";
import gallery35 from "@/assets/gallery-35.jpg";
import gallery36 from "@/assets/gallery-36.jpg";
import gallery37 from "@/assets/gallery-37.jpg";
import gallery38 from "@/assets/gallery-38.jpg";
import gallery39 from "@/assets/gallery-39.jpg";
import gallery40 from "@/assets/gallery-40.jpg";
import gallery41 from "@/assets/gallery-41.jpg";
import gallery42 from "@/assets/gallery-42.jpg";
import gallery43 from "@/assets/gallery-43.jpg";
import gallery44 from "@/assets/gallery-44.jpg";
import gallery45 from "@/assets/gallery-45.jpg";
import gallery46 from "@/assets/gallery-46.jpg";
import gallery47 from "@/assets/gallery-47.jpg";
import gallery48 from "@/assets/gallery-48.jpg";
import gallery49 from "@/assets/gallery-49.jpg";
import gallery50 from "@/assets/gallery-50.jpg";
import gallery51 from "@/assets/gallery-51.jpg";
import gallery52 from "@/assets/gallery-52.jpg";
import gallery53 from "@/assets/gallery-53.jpg";
import gallery54 from "@/assets/gallery-54.jpg";
import gallery55 from "@/assets/gallery-55.jpg";
import gallery56 from "@/assets/gallery-56.jpg";
import gallery57 from "@/assets/gallery-57.jpg";
import gallery58 from "@/assets/gallery-58.jpg";
import galleryMonad1 from "@/assets/gallery-monad-blitz-1.jpg";
import galleryMonad2 from "@/assets/gallery-monad-blitz-2.jpg";
import galleryMonad3 from "@/assets/gallery-monad-blitz-3.jpg";
import galleryMonad4 from "@/assets/gallery-monad-blitz-4.jpg";
import galleryMonad5 from "@/assets/gallery-monad-blitz-5.jpg";
import galleryMonad6 from "@/assets/gallery-monad-blitz-6.jpg";
import galleryMonad7 from "@/assets/gallery-monad-blitz-7.jpg";
import galleryNew1 from "@/assets/gallery-new-1.jpg";
import galleryNew2 from "@/assets/gallery-new-2.jpg";
import galleryNew3 from "@/assets/gallery-new-3.jpg";
import galleryNew4 from "@/assets/gallery-new-4.jpg";
import galleryNew5 from "@/assets/gallery-new-5.jpg";
import galleryNew6 from "@/assets/gallery-new-6.jpg";
import galleryNew7 from "@/assets/gallery-new-7.jpg";
import galleryNew8 from "@/assets/gallery-new-8.jpg";
import galleryNew9 from "@/assets/gallery-new-9.jpg";
import galleryNew10 from "@/assets/gallery-new-10.jpg";
import galleryMm1 from "@/assets/gallery-mm-1.jpg";
import galleryMm2 from "@/assets/gallery-mm-2.jpg";
import galleryMm3 from "@/assets/gallery-mm-3.jpg";
import galleryMm4 from "@/assets/gallery-mm-4.jpg";
import galleryMm5 from "@/assets/gallery-mm-5.jpg";
import galleryMm6 from "@/assets/gallery-mm-6.jpg";
import galleryMm7 from "@/assets/gallery-mm-7.jpg";
import galleryMm8 from "@/assets/gallery-mm-8.png";
import galleryHeygen1 from "@/assets/gallery-heygen-1.jpg";
import galleryHeygen2 from "@/assets/gallery-heygen-2.jpg";
import galleryHeygen3 from "@/assets/gallery-heygen-3.jpg";
import galleryHeygen4 from "@/assets/gallery-heygen-4.jpg";
import galleryHeygen5 from "@/assets/gallery-heygen-5.jpg";
import galleryMeetup1 from "@/assets/gallery-meetup-1.jpg";
import galleryMeetup2 from "@/assets/gallery-meetup-2.jpg";
import galleryMeetup3 from "@/assets/gallery-meetup-3.jpg";
import galleryMeetup4 from "@/assets/gallery-meetup-4.jpg";
import galleryMeetup5 from "@/assets/gallery-meetup-5.jpg";
import galleryDevcon1 from "@/assets/gallery-devcon-1.jpg";
import galleryDevcon2 from "@/assets/gallery-devcon-2.jpg";
import galleryDevcon3 from "@/assets/gallery-devcon-3.jpg";
import galleryDevcon4 from "@/assets/gallery-devcon-4.jpg";
import galleryDevcon5 from "@/assets/gallery-devcon-5.png";

type Img = { src: string; label: string };

const eventModules = import.meta.glob<string>(
  "@/assets/events/*.jpg",
  { eager: true, import: "default" }
);

const eventPhotos: Img[] = Object.entries(eventModules)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, src], idx) => ({
    src,
    label: `Event Highlight #${String(idx + 1).padStart(2, "0")}`,
  }));

const legacyImages: Img[] = [
  { src: galleryDevcon1, label: "Devcon Volunteer Roadmap — Q&A" },
  { src: galleryDevcon2, label: "Devcon Volunteer Call — Live Chat" },
  { src: galleryDevcon3, label: "Devcon Volunteer Roadmap Phases" },
  { src: galleryDevcon4, label: "Devcon 8 Mumbai — Announcement" },
  { src: galleryDevcon5, label: "Hackathon Workshop — Laptops Out" },
  { src: galleryMeetup1, label: "Portfolio Live on MSI Setup" },
  { src: galleryMeetup2, label: "Miro x New3 India — Group Photo" },
  { src: galleryMeetup3, label: "Super1 Commune — Networking" },
  { src: galleryMeetup4, label: "Mainnet Jabalpur v2 — Squad" },
  { src: galleryMeetup5, label: "The Grid — Attentive Session" },
  { src: galleryHeygen1, label: "HeyGen User Meetup — Group Photo" },
  { src: galleryHeygen2, label: "HeyGen Meetup — Session at The Grid" },
  { src: galleryHeygen3, label: "HeyGen Meetup — Community Selfie" },
  { src: galleryHeygen4, label: "HeyGen Meetup — Speaker Session" },
  { src: galleryHeygen5, label: "HeyGen Meetup — The Grid Conference" },
  { src: galleryMonad4, label: "Monad Blitz Hackathon Hall" },
  { src: galleryMonad5, label: "Monad Blitz Hands Raised" },
  { src: galleryMonad6, label: "Monad Blitz Registration" },
  { src: galleryMonad7, label: "Monad Blitz Speaker Session" },
  { src: galleryMm8, label: "Monad Blitz Duo Stage" },
  { src: galleryMm6, label: "Monad Hackathon Focus" },
  { src: galleryMm3, label: "Frontier Hackathon Hall" },
  { src: galleryMm7, label: "Builder Squad Selfie" },
  { src: galleryMm1, label: "Solana Ecosystem Call" },
  { src: galleryMm2, label: "Deep Coding Session" },
  { src: galleryMm5, label: "Dev Duo Workstation" },
  { src: galleryMm4, label: "Night Out with Builders" },
  { src: galleryNew1, label: "Solana Builder Pose" },
  { src: galleryNew2, label: "Late Night Coding Session" },
  { src: galleryNew3, label: "Deep Work Mode" },
  { src: galleryNew4, label: "In the Zone" },
  { src: galleryNew5, label: "Frontier Hackathon Squad" },
  { src: galleryNew6, label: "Hacker's Workstation" },
  { src: galleryNew7, label: "Builder Vibes" },
  { src: galleryNew8, label: "Builder Community Group" },
  { src: galleryNew9, label: "Frontier Hackathon Hall" },
  { src: galleryNew10, label: "Hackathon Conference Room" },
  { src: galleryMonad1, label: "Monad Blitz Stage" },
  { src: galleryMonad2, label: "Monad Blitz Duo" },
  { src: galleryMonad3, label: "Monad Event Pose" },
  { src: gallery50, label: "CodecraX Group Photo" },
  { src: gallery51, label: "With a Builder" },
  { src: gallery52, label: "CodecraX Banner" },
  { src: gallery53, label: "CodecraX Pose" },
  { src: gallery54, label: "Workshop Session" },
  { src: gallery55, label: "CodecraX Audience" },
  { src: gallery56, label: "Deep Focus Coding" },
  { src: gallery57, label: "Community Builder Night Duo" },
  { src: gallery58, label: "MetaMask Builder Night" },
  { src: gallery1, label: "Conference Session" },
  { src: gallery2, label: "Make Progress" },
  { src: gallery3, label: "Event Moments" },
  { src: gallery4, label: "Tech Talk" },
  { src: gallery5, label: "Community Meetup" },
  { src: gallery6, label: "Team Discussion" },
  { src: gallery7, label: "Coding Session" },
  { src: gallery8, label: "Networking" },
  { src: gallery9, label: "IIT Bombay" },
  { src: gallery10, label: "Story Protocol" },
  { src: gallery11, label: "Team IlmTech" },
  { src: gallery12, label: "Duo Moment" },
  { src: gallery14, label: "Hackathon Grind" },
  { src: gallery15, label: "Friends at Event" },
  { src: gallery16, label: "Chandigarh University" },
  { src: gallery17, label: "CU Campus" },
  { src: gallery18, label: "AI Founders Hackathon" },
  { src: gallery19, label: "Setup Station" },
  { src: gallery20, label: "Team Selfie" },
  { src: gallery21, label: "Seminar Hall" },
  { src: gallery22, label: "Gyan Ganga Lab" },
  { src: gallery23, label: "Thoughtful Moment" },
  { src: gallery25, label: "Hackathon Vibes" },
  { src: gallery27, label: "Agentic AI Hackathon" },
  { src: gallery28, label: "Team Gathering" },
  { src: gallery29, label: "Friends Meetup" },
  { src: gallery30, label: "P2P Workshop" },
  { src: gallery31, label: "With a Friend" },
  { src: gallery32, label: "Crypto Event Collage" },
  { src: gallery33, label: "Freedom Through Crypto" },
  { src: gallery34, label: "Community Builder Night" },
  { src: gallery35, label: "Squad Goals" },
  { src: gallery36, label: "Working Session" },
  { src: gallery37, label: "Thumbs Up" },
  { src: gallery38, label: "MetaMask Meetup" },
  { src: gallery39, label: "Builder Vibes" },
  { src: gallery40, label: "Selfie Time" },
  { src: gallery41, label: "Thumbs Up Duo" },
  { src: gallery42, label: "CodecraX Web3" },
  { src: gallery43, label: "CodecraX Pose" },
  { src: gallery44, label: "CodecraX Close" },
  { src: gallery45, label: "CodecraX Workshop" },
  { src: gallery46, label: "Deep Focus" },
  { src: gallery47, label: "Speaker Session" },
  { src: gallery48, label: "Group Photo" },
  { src: gallery49, label: "Builder Night Duo" },
];

const allImages: Img[] = [...eventPhotos, ...legacyImages];

const splitRows = (arr: Img[], rowsCount: number): Img[][] => {
  const out: Img[][] = Array.from({ length: rowsCount }, () => []);
  arr.forEach((it, i) => out[i % rowsCount].push(it));
  return out;
};

const rows = splitRows(allImages, 4);

interface MarqueeRowProps {
  images: Img[];
  duration: number;
  reverse?: boolean;
  height: string;
  onSelect: (index: number) => void;
  indexMap: Map<string, number>;
  revealedSet: Set<number>;
  isLight: boolean;
}

const MarqueeRow = ({
  images,
  duration,
  reverse,
  height,
  onSelect,
  indexMap,
  revealedSet,
  isLight,
}: MarqueeRowProps) => {
  const doubled = [...images, ...images];
  return (
    <div className="gallery-marquee-row relative overflow-hidden py-2">
      <div
        className="gallery-marquee-track flex w-max gap-4"
        style={{
          animation: `${reverse ? "marqueeReverse" : "marqueeX"} ${duration}s linear infinite`,
          willChange: "transform",
        }}
      >
        {doubled.map((img, i) => {
          const globalIdx = indexMap.get(img.src) ?? 0;
          const isRevealed = revealedSet.has(globalIdx);
          return (
            <button
              key={`${img.label}-${i}`}
              type="button"
              onClick={() => onSelect(globalIdx)}
              aria-label={`View ${img.label} in color`}
              className={`group/card relative ${height} flex-shrink-0 overflow-hidden rounded-2xl border transition-all duration-300 ease-out hover:scale-[1.08] hover:-translate-y-1.5 hover:z-20 focus:outline-none cursor-pointer ${
                isLight
                  ? "border-[#E5E5E5] bg-white hover:border-[#2563EB] shadow-[0_8px_24px_-12px_rgba(17,17,17,0.12)] hover:shadow-[0_20px_40px_-12px_rgba(37,99,235,0.35)]"
                  : "border-[#252830] bg-[#12151B] hover:border-[#246BFD] hover:shadow-[0_20px_40px_-12px_rgba(36,107,253,0.45)]"
              }`}
            >
              <img
                src={img.src}
                alt={img.label}
                decoding="async"
                className={`h-full w-auto object-cover transition-all duration-300 ease-out group-hover/card:grayscale-0 group-hover/card:brightness-100 group-hover/card:contrast-100 group-hover/card:scale-[1.04] ${
                  isRevealed
                    ? "grayscale-0 brightness-100 contrast-100"
                    : "grayscale brightness-[0.82] contrast-125"
                }`}
                draggable={false}
              />
              <div
                className={`pointer-events-none absolute inset-x-0 bottom-0 translate-y-full p-3 transition-transform duration-300 group-hover/card:translate-y-0 flex items-center justify-between gap-2 ${
                  isLight
                    ? "bg-gradient-to-t from-white/95 via-white/80 to-transparent"
                    : "bg-gradient-to-t from-[#050505]/95 via-[#050505]/70 to-transparent"
                }`}
              >
                <p
                  className={`truncate font-mono text-xs ${
                    isLight ? "text-[#2563EB] font-semibold" : "text-[#246BFD]"
                  }`}
                >
                  {img.label}
                </p>
                <Maximize2
                  className={`w-3 h-3 shrink-0 ${
                    isLight ? "text-[#111111]" : "text-white"
                  }`}
                />
              </div>
            </button>
          );
        })}
      </div>
      <style>{`
        .gallery-marquee-row:hover .gallery-marquee-track { animation-play-state: paused !important; }
        @keyframes marqueeX {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marqueeReverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
};

export const Gallery = () => {
  const { isLight } = useTheme();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showAllGrid, setShowAllGrid] = useState(false);
  const [revealedIndices, setRevealedIndices] = useState<Set<number>>(() => new Set());

  const indexMap = new Map<string, number>();
  allImages.forEach((item, idx) => {
    if (!indexMap.has(item.src)) indexMap.set(item.src, idx);
  });

  const handleSelectPhoto = (index: number) => {
    setRevealedIndices((prev) => {
      if (prev.has(index)) return prev;
      const next = new Set(prev);
      next.add(index);
      return next;
    });
    setSelectedIndex(index);
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      else if (e.key === "ArrowRight") {
        const nextIdx = (selectedIndex + 1) % allImages.length;
        handleSelectPhoto(nextIdx);
      } else if (e.key === "ArrowLeft") {
        const prevIdx = (selectedIndex - 1 + allImages.length) % allImages.length;
        handleSelectPhoto(prevIdx);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex]);

  const activeImg = selectedIndex !== null ? allImages[selectedIndex] : null;

  return (
    <section
      className="relative overflow-hidden py-24 sm:py-32 bg-[#050505] text-white border-t border-[#252830]"
      id="gallery"
    >
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14">
        <div className="flex items-center justify-between pb-6 border-b border-[#252830] mb-8">
          <span className="editorial-eyebrow">
            [ 08 // FIELD RECORD &middot; {allImages.length} PHOTOS ]
          </span>
          <span className="font-mono text-xs text-[#9A9CA3] uppercase tracking-widest hidden sm:inline-block">
            CONFERENCES, MEETS &amp; SPRINT MEMORIES
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="editorial-section-title text-white">
              <span>Moments, milestones</span>
              <br />
              <span>
                &amp; builder{" "}
                <span className="italic font-normal text-[#246BFD]">
                  memories.
                </span>
              </span>
            </h2>
            <p className="mt-3 text-base text-[#A4A7AF] font-sans max-w-xl">
              A visual chronicle across Devcon Mumbai, Monad Blitz, HeyGen developer summits, and hackathon war rooms.
            </p>
          </motion.div>

          {/* Marquee vs All-Photos Grid Switcher */}
          <div className="flex flex-wrap items-center gap-2 self-start md:self-end">
            {revealedIndices.size > 0 && (
              <button
                type="button"
                onClick={() => setRevealedIndices(new Set())}
                className="px-3.5 py-1.5 rounded-full border border-[#252830] bg-[#0B0D10] font-mono text-[11px] font-semibold uppercase tracking-wider text-[#9A9CA3] hover:text-white hover:border-[#246BFD] transition-all cursor-pointer"
              >
                RESET B&amp;W ({revealedIndices.size})
              </button>
            )}
            <div className="inline-flex items-center gap-1 p-1 rounded-full border border-[#252830] bg-[#0B0D10]">
              <button
                type="button"
                onClick={() => setShowAllGrid(false)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-[11px] font-semibold uppercase tracking-wider transition-all ${
                  !showAllGrid
                    ? "light-dark-pill bg-[#246BFD] text-white"
                    : "text-[#9A9CA3] hover:text-white"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>MOVING STREAM</span>
              </button>
              <button
                type="button"
                onClick={() => setShowAllGrid(true)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-[11px] font-semibold uppercase tracking-wider transition-all ${
                  showAllGrid
                    ? "light-dark-pill bg-[#246BFD] text-white"
                    : "text-[#9A9CA3] hover:text-white"
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
                <span>ALL ({allImages.length})</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Moving 4-Row Marquee OR Full 168-Photo Grid */}
      {!showAllGrid ? (
        <div
          className="relative"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
          }}
        >
          <MarqueeRow
            images={rows[0]}
            duration={150}
            height="h-44 md:h-52"
            onSelect={handleSelectPhoto}
            indexMap={indexMap}
            revealedSet={revealedIndices}
            isLight={isLight}
          />
          <MarqueeRow
            images={rows[1]}
            duration={170}
            reverse
            height="h-40 md:h-48"
            onSelect={handleSelectPhoto}
            indexMap={indexMap}
            revealedSet={revealedIndices}
            isLight={isLight}
          />
          <MarqueeRow
            images={rows[2]}
            duration={160}
            height="h-44 md:h-52"
            onSelect={handleSelectPhoto}
            indexMap={indexMap}
            revealedSet={revealedIndices}
            isLight={isLight}
          />
          <MarqueeRow
            images={rows[3]}
            duration={180}
            reverse
            height="h-40 md:h-48"
            onSelect={handleSelectPhoto}
            indexMap={indexMap}
            revealedSet={revealedIndices}
            isLight={isLight}
          />
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
            {allImages.map((img, idx) => {
              const isRevealed = revealedIndices.has(idx);
              return (
                <motion.button
                  key={`${img.label}-${idx}`}
                  type="button"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25, delay: Math.min((idx % 24) * 0.015, 0.35) }}
                  onClick={() => handleSelectPhoto(idx)}
                  aria-label={`View ${img.label} in color`}
                  className="group relative aspect-square rounded-xl overflow-hidden border border-[#252830] bg-[#12151B] hover:border-[#246BFD] hover:scale-[1.06] hover:-translate-y-1 hover:z-10 hover:shadow-[0_18px_36px_-10px_rgba(36,107,253,0.45)] transition-all duration-300 ease-out cursor-pointer"
                >
                  <img
                    src={img.src}
                    alt={img.label}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover group-hover:scale-105 group-hover:grayscale-0 group-hover:brightness-100 group-hover:contrast-100 transition-all duration-300 ease-out ${
                      isRevealed
                        ? "grayscale-0 brightness-100 contrast-100"
                        : "grayscale brightness-[0.82] contrast-125"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2">
                    <span className="font-mono text-[10px] text-white truncate">
                      {img.label}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      )}

      {/* Photo Lightbox Modal */}
      <AnimatePresence>
        {activeImg && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-[#050505]/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
            onClick={() => setSelectedIndex(null)}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close photo"
              className="absolute top-6 right-6 p-2.5 rounded-full border border-[#252830] bg-[#0B0D10] text-white hover:border-[#246BFD] transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleSelectPhoto(
                  (selectedIndex - 1 + allImages.length) % allImages.length
                );
              }}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full border border-[#252830] bg-[#0B0D10] text-white hover:border-[#246BFD] transition-colors z-10"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div
              className="max-w-5xl max-h-[85vh] flex flex-col items-center gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeImg.src}
                alt={activeImg.label}
                className="max-w-full max-h-[76vh] rounded-2xl border border-[#252830] object-contain shadow-2xl"
              />
              <div className="flex items-center gap-3 font-mono text-xs text-[#A4A7AF]">
                <span className="text-white font-semibold">{activeImg.label}</span>
                <span>
                  ({selectedIndex + 1} / {allImages.length})
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleSelectPhoto((selectedIndex + 1) % allImages.length);
              }}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full border border-[#252830] bg-[#0B0D10] text-white hover:border-[#246BFD] transition-colors z-10"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
