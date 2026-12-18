"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useLanguage } from "./LanguageContext";

interface StoryPhotoItem {
  key: string;
  src: string;
  fallback?: string;
  label: string;
  tilt: number;
  isLandscape?: boolean;
}

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

// 3D Surface Shadow + အကြောမျှင်အသေးစိတ်ပါသည့် Realistic လိပ်ပြာ
function RealisticButterfly({
  idPrefix,
  className = "",
  size = 38,
  delay = 0,
  landRotate = -14,
  flightFrom = { x: 46, y: -34 },
}: {
  idPrefix: string;
  className?: string;
  size?: number;
  delay?: number;
  landRotate?: number;
  flightFrom?: { x: number; y: number };
}) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{
        opacity: 0,
        x: flightFrom.x,
        y: flightFrom.y,
        rotate: landRotate + 24,
        scale: 0.72,
      }}
      whileInView={{
        opacity: 1,
        x: [flightFrom.x, flightFrom.x * 0.45, 0],
        y: [flightFrom.y, flightFrom.y * 0.25 - 10, 0],
        rotate: [landRotate + 24, landRotate - 8, landRotate],
        scale: [0.72, 0.92, 1],
      }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 1.75,
        delay,
        times: [0, 0.55, 1],
        ease: LUXURY_EASE,
      }}
      className={`pointer-events-none select-none ${className}`}
    >
      <motion.div
        animate={{
          y: [0, -2, 0, -1, 0],
          rotate: [0, 2.2, -1.5, 1, 0],
        }}
        transition={{
          duration: 7.2,
          delay: delay + 1.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative"
      >
        <motion.div
          animate={{
            scale: [1, 0.86, 1, 0.9, 1],
            opacity: [0.34, 0.22, 0.34, 0.25, 0.34],
          }}
          transition={{
            duration: 6.4,
            delay: delay + 1.7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            width: size * 0.75,
            height: size * 0.38,
            background:
              "radial-gradient(ellipse at center, rgba(35,26,18,0.55) 0%, rgba(35,26,18,0) 75%)",
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/3 translate-y-2.5 rounded-full blur-[3px]"
        />

        <svg
          width={size}
          height={size}
          viewBox="0 0 80 80"
          fill="none"
          className="relative z-10 overflow-visible"
        >
          <defs>
            <radialGradient
              id={`${idPrefix}-wing-l`}
              cx="65%"
              cy="45%"
              r="65%"
            >
              <stop offset="0%" stopColor="#F5DDA0" />
              <stop offset="45%" stopColor="#D7B160" />
              <stop offset="78%" stopColor="#B8934A" />
              <stop offset="100%" stopColor="#4A381C" />
            </radialGradient>

            <radialGradient
              id={`${idPrefix}-wing-r`}
              cx="35%"
              cy="45%"
              r="65%"
            >
              <stop offset="0%" stopColor="#F5DDA0" />
              <stop offset="45%" stopColor="#D7B160" />
              <stop offset="78%" stopColor="#B8934A" />
              <stop offset="100%" stopColor="#4A381C" />
            </radialGradient>

            <linearGradient
              id={`${idPrefix}-body`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#1D1712" />
              <stop offset="50%" stopColor="#4A3928" />
              <stop offset="100%" stopColor="#1D1712" />
            </linearGradient>
          </defs>

          <motion.g
            style={{ transformOrigin: "39px 40px" }}
            animate={{
              scaleX: [1, 0.25, 0.95, 0.3, 1, 1, 0.72, 1],
              skewY: [0, -6, 0, -5, 0, 0, -3, 0],
            }}
            transition={{
              duration: 6.4,
              delay: delay + 1.6,
              repeat: Infinity,
              times: [0, 0.06, 0.13, 0.2, 0.28, 0.68, 0.82, 1],
              ease: "easeInOut",
            }}
          >
            <path
              d="M38 37 C28 16, 7 13, 8 30 C9 40, 24 44, 38 41 Z"
              fill={`url(#${idPrefix}-wing-l)`}
              stroke="#3B2C16"
              strokeWidth="1.2"
            />
            <path
              d="M38 42 C25 43, 13 54, 19 63 C25 70, 35 58, 38 44 Z"
              fill={`url(#${idPrefix}-wing-l)`}
              stroke="#3B2C16"
              strokeWidth="1.2"
            />
            <path
              d="M37 38 C27 29, 18 24, 11 24 M37 39 C26 35, 17 34, 10 34 M37 43 C28 49, 23 55, 20 60"
              stroke="#3B2C16"
              strokeOpacity="0.42"
              strokeWidth="0.75"
              strokeLinecap="round"
            />
            <circle cx="11.5" cy="24" r="1.2" fill="#FFFDF8" fillOpacity="0.9" />
            <circle cx="11" cy="29" r="1.1" fill="#FFFDF8" fillOpacity="0.85" />
            <circle cx="12.5" cy="34" r="1" fill="#FFFDF8" fillOpacity="0.85" />
            <circle cx="18.5" cy="57" r="1.1" fill="#FFFDF8" fillOpacity="0.85" />
            <circle cx="22.5" cy="61" r="1" fill="#FFFDF8" fillOpacity="0.8" />
          </motion.g>

          <motion.g
            style={{ transformOrigin: "41px 40px" }}
            animate={{
              scaleX: [1, 0.25, 0.95, 0.3, 1, 1, 0.72, 1],
              skewY: [0, 6, 0, 5, 0, 0, 3, 0],
            }}
            transition={{
              duration: 6.4,
              delay: delay + 1.6,
              repeat: Infinity,
              times: [0, 0.06, 0.13, 0.2, 0.28, 0.68, 0.82, 1],
              ease: "easeInOut",
            }}
          >
            <path
              d="M42 37 C52 16, 73 13, 72 30 C71 40, 56 44, 42 41 Z"
              fill={`url(#${idPrefix}-wing-r)`}
              stroke="#3B2C16"
              strokeWidth="1.2"
            />
            <path
              d="M42 42 C55 43, 67 54, 61 63 C55 70, 45 58, 42 44 Z"
              fill={`url(#${idPrefix}-wing-r)`}
              stroke="#3B2C16"
              strokeWidth="1.2"
            />
            <path
              d="M43 38 C53 29, 62 24, 69 24 M43 39 C54 35, 63 34, 70 34 M43 43 C52 49, 57 55, 60 60"
              stroke="#3B2C16"
              strokeOpacity="0.42"
              strokeWidth="0.75"
              strokeLinecap="round"
            />
            <circle cx="68.5" cy="24" r="1.2" fill="#FFFDF8" fillOpacity="0.9" />
            <circle cx="69" cy="29" r="1.1" fill="#FFFDF8" fillOpacity="0.85" />
            <circle cx="67.5" cy="34" r="1" fill="#FFFDF8" fillOpacity="0.85" />
            <circle cx="61.5" cy="57" r="1.1" fill="#FFFDF8" fillOpacity="0.85" />
            <circle cx="57.5" cy="61" r="1" fill="#FFFDF8" fillOpacity="0.8" />
          </motion.g>

          <ellipse
            cx="40"
            cy="41"
            rx="1.9"
            ry="12.5"
            fill={`url(#${idPrefix}-body)`}
          />
          <circle cx="40" cy="28" r="2.1" fill="#231B15" />
          <path
            d="M39 27 C36.5 21, 34 18.5, 31.5 18.5"
            stroke="#231B15"
            strokeWidth="1.05"
            strokeLinecap="round"
          />
          <circle cx="31.3" cy="18.5" r="0.9" fill="#231B15" />
          <path
            d="M41 27 C43.5 21, 46 18.5, 48.5 18.5"
            stroke="#231B15"
            strokeWidth="1.05"
            strokeLinecap="round"
          />
          <circle cx="48.7" cy="18.5" r="0.9" fill="#231B15" />
        </svg>
      </motion.div>
    </motion.div>
  );
}

// ၁။ 2025 — Finally, Us. ခရီးသွားအမှတ်တရ ပုံ ၁၁ ပုံ
const TRAVEL_PHOTOS: StoryPhotoItem[] = [
  { key: "tr-1", src: "/travel-1.jpg", fallback: "/album-1.jpg", label: "Kalaw · 4,291 ft", tilt: -2.2 },
  { key: "tr-2", src: "/travel-2.jpg", fallback: "/album-2.jpg", label: "Misty Hills", tilt: 2.0 },
  { key: "tr-3", src: "/travel-3.jpg", fallback: "/album-3.jpg", label: "Golden Sunflowers", tilt: 1.8 },
  { key: "tr-4", src: "/travel-4.jpg", label: "Highland Ridge", tilt: -1.8 },
  { key: "tr-5", src: "/travel-5.jpg", label: "Kalaw Railway", tilt: -2.0 },
  { key: "tr-6", src: "/travel-6.jpg", label: "Ancient Pagodas", tilt: 2.2 },
  { key: "tr-7", src: "/travel-7.jpg", label: "Golden Sunset", tilt: 1.6 },
  { key: "tr-8", src: "/travel-8.jpg", label: "Chaung Thar Beach", tilt: -2.2 },
  { key: "tr-9", src: "/travel-9.jpg", label: "Open Horizons", tilt: -1.6 },
  { key: "tr-10", src: "/travel-10.jpg", label: "Together Always", tilt: 1.9 },
  { key: "tr-11", src: "/travel-11.jpg", label: "Our Journey", tilt: -1.8 },
];

// ၂။ The Proposal ပုံ ၅ ပုံ (ပထမဆုံးပုံကို Arch Frame နဲ့ ပြမည်)
const PROPOSAL_PHOTOS: StoryPhotoItem[] = [
  { key: "pr-1", src: "/proposal-1.jpg", label: "Will You Marry Me?", tilt: 0, isLandscape: true },
  { key: "pr-2", src: "/proposal-2.jpg", label: "The Surprise", tilt: 2.0 },
  { key: "pr-3", src: "/proposal-3.jpg", label: "Happiest Moment", tilt: -1.8 },
  { key: "pr-4", src: "/proposal-4.jpg", label: "She Said Yes", tilt: -2.1 },
  { key: "pr-5", src: "/proposal-5.jpg", label: "Forever Begins", tilt: 1.6 },
];

// ၃။ November 5, 2026 — Engagement & Signing ပုံ ၈ ပုံ
const ENGAGEMENT_PHOTOS: StoryPhotoItem[] = [
  { key: "en-1", src: "/engagement-1.jpg", label: "Nov 5, 2026 · Officially Ours", tilt: -1.8, isLandscape: true },
  { key: "en-2", src: "/engagement-2.jpg", label: "With Families' Blessings", tilt: 2.0 },
  { key: "en-3", src: "/engagement-3.jpg", label: "Signing Our Vows", tilt: 1.6 },
  { key: "en-4", src: "/engagement-4.jpg", label: "Sealed With Love", tilt: -2.0 },
  { key: "en-5", src: "/engagement-5.jpg", label: "Celebration of Love", tilt: -1.5 },
  { key: "en-6", src: "/engagement-6.jpg", label: "Joyful Moments", tilt: 1.8 },
  { key: "en-7", src: "/engagement-7.jpg", label: "Together Forever", tilt: -1.9 },
  { key: "en-8", src: "/engagement-8.jpg", label: "Cherished Memories", tilt: 2.1 },
];

const LACE_PATTERN_URI = `url("data:image/svg+xml,%3Csvg width='84' height='84' viewBox='0 0 84 84' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%239C7E4F' stroke-opacity='0.07' stroke-width='1'%3E%3Ccircle cx='42' cy='42' r='28'/%3E%3Ccircle cx='42' cy='42' r='16' stroke-dasharray='3 3'/%3E%3Cpath d='M42 6 C46 18, 46 24, 42 30 C38 24, 38 18, 42 6 Z'/%3E%3Cpath d='M42 78 C46 66, 46 60, 42 54 C38 60, 38 66, 42 78 Z'/%3E%3Cpath d='M6 42 C18 38, 24 38, 30 42 C24 46, 18 46, 6 42 Z'/%3E%3Cpath d='M78 42 C66 38, 60 38, 54 42 C60 46, 66 46, 78 42 Z'/%3E%3Ccircle cx='42' cy='42' r='3'/%3E%3C/g%3E%3C/svg%3E")`;

export function OurStory() {
  const { t } = useLanguage();
  const timelineContainerRef = useRef<HTMLDivElement | null>(null);
  const [hiddenKeys, setHiddenKeys] = useState<Record<string, boolean>>({});
  const [resolvedSrcMap, setResolvedSrcMap] = useState<Record<string, string>>({});
  const [lightboxState, setLightboxState] = useState<{
    items: StoryPhotoItem[];
    index: number;
  } | null>(null);

  const { scrollYProgress } = useScroll({
    target: timelineContainerRef,
    offset: ["start 65%", "end 85%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  const sparklePos = useTransform(smoothProgress, [0, 1], ["1%", "98%"]);
  const lineHeight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  const handlePhotoError = (photo: StoryPhotoItem) => {
    if (photo.fallback && resolvedSrcMap[photo.key] !== photo.fallback) {
      setResolvedSrcMap((prev) => ({ ...prev, [photo.key]: photo.fallback! }));
    } else {
      setHiddenKeys((prev) =>
        prev[photo.key] ? prev : { ...prev, [photo.key]: true }
      );
    }
  };

  // အလယ်မျဉ်းပေါ်က ရွှေရောင် Milestone Marker အဝိုင်းလေး (01, 02, 03, 04)
  const renderMilestoneMarker = (label: string) => (
    <div className="relative z-20 col-start-2 flex items-center justify-center">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65, ease: LUXURY_EASE }}
        className="flex h-7 w-7 items-center justify-center rounded-full border-[1.5px] border-[#C6A25A] bg-[#FAF6EE] text-[9px] font-semibold tracking-wider text-[#3E2E22] shadow-[0_4px_14px_rgba(156,126,79,0.28)] sm:h-8 sm:w-8 sm:text-[10px] md:h-9 md:w-9 md:border-2"
      >
        {label}
      </motion.div>
    </div>
  );

  // Polaroid စက္ကူဘောင် + Tape ဒီဇိုင်း
  const renderPolaroidCard = (
    photo: StoryPhotoItem,
    originalIndex: number,
    galleryList: StoryPhotoItem[]
  ) => {
    const currentSrc = resolvedSrcMap[photo.key] || photo.src;

    return (
      <motion.button
        key={photo.key}
        type="button"
        initial={{ opacity: 0, y: 26, rotate: photo.tilt }}
        whileInView={{ opacity: 1, y: 0, rotate: photo.tilt }}
        whileHover={{
          y: -6,
          rotate: 0,
          scale: 1.03,
          transition: { duration: 0.35, ease: LUXURY_EASE },
        }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: LUXURY_EASE }}
        onClick={() =>
          setLightboxState({ items: galleryList, index: originalIndex })
        }
        className={`group relative w-full rounded-[4px] border border-[#E6DEC8] bg-[#FFFFFF] p-2 pb-3.5 text-left shadow-[0_18px_40px_rgba(62,46,34,0.12)] focus:outline-none sm:p-3 sm:pb-5 ${
          photo.isLandscape ? "max-w-[315px]" : "max-w-[275px]"
        }`}
      >
        <span className="pointer-events-none absolute -top-2.5 left-1/2 z-10 h-4 w-12 -translate-x-1/2 rotate-[0.8deg] bg-[#E8DEC8]/90 shadow-2xs sm:w-14" />

        <div
          className={`relative w-full overflow-hidden bg-[#EFE8DA] ${
            photo.isLandscape ? "aspect-[4/3]" : "aspect-[4/5]"
          }`}
        >
          <img
            src={currentSrc}
            alt={photo.label}
            onError={() => handlePhotoError(photo)}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3E2E22]/15 via-transparent to-transparent opacity-50 transition-opacity group-hover:opacity-15" />
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-1 px-0.5 sm:mt-3 sm:px-1">
          <span className="line-clamp-1 font-serif italic text-[11px] text-[#4A3F35] sm:text-xs">
            {photo.label}
          </span>
          <span className="shrink-0 text-[9px] font-medium tracking-[0.2em] text-[#9C7E4F]">
            {String(originalIndex + 1).padStart(2, "0")}
          </span>
        </div>
      </motion.button>
    );
  };

  // အလယ်မျဉ်း ဘယ်/ညာ နှစ်ဖက်ခွဲ Polaroid Gallery
  const renderPolaroidGallery = (
    photos: StoryPhotoItem[],
    startSide: "left" | "right" = "left"
  ) => {
    const visiblePhotos = photos.filter((p) => !hiddenKeys[p.key]);
    if (visiblePhotos.length === 0) return null;

    const firstGroup = visiblePhotos
      .map((photo, originalIndex) => ({ photo, originalIndex }))
      .filter((_, idx) => idx % 2 === 0);

    const secondGroup = visiblePhotos
      .map((photo, originalIndex) => ({ photo, originalIndex }))
      .filter((_, idx) => idx % 2 === 1);

    const leftItems = startSide === "left" ? firstGroup : secondGroup;
    const rightItems = startSide === "left" ? secondGroup : firstGroup;

    return (
      <div className="relative z-10 mt-8 grid grid-cols-[1fr_42px_1fr] items-start gap-2 sm:mt-10 sm:grid-cols-[1fr_56px_1fr] sm:gap-4 md:mt-12 md:grid-cols-[1fr_84px_1fr] md:gap-8">
        <div
          className={`flex flex-col items-end gap-4 sm:gap-7 md:gap-12 md:pr-4 ${
            startSide === "right" ? "mt-6 md:mt-16" : ""
          }`}
        >
          {leftItems.map(({ photo, originalIndex }) =>
            renderPolaroidCard(photo, originalIndex, visiblePhotos)
          )}
        </div>

        <div />

        <div
          className={`flex flex-col items-start gap-4 sm:gap-7 md:gap-12 md:pl-4 ${
            startSide === "left" ? "mt-6 md:mt-16" : ""
          }`}
        >
          {rightItems.map(({ photo, originalIndex }) =>
            renderPolaroidCard(photo, originalIndex, visiblePhotos)
          )}
        </div>
      </div>
    );
  };

  // The Proposal ပုံ ၅ ပုံကို Arch Frame (အဓိကပုံ) + ဝန်းရံ Polaroid ပုံများအဖြစ် ပြသရန်
  const renderProposalShowcase = () => {
    const visibleProposal = PROPOSAL_PHOTOS.filter((p) => !hiddenKeys[p.key]);
    if (visibleProposal.length === 0) return null;

    const [heroPhoto, ...restPhotos] = visibleProposal;
    const heroSrc = resolvedSrcMap[heroPhoto.key] || heroPhoto.src;

    return (
      <div className="relative z-10 mt-10 flex flex-col items-center">
        {/* အပေါ်ခုံး Arch Frame (Featured Proposal Photo) */}
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          whileHover={{ y: -5, scale: 1.02 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: LUXURY_EASE }}
          onClick={() =>
            setLightboxState({ items: visibleProposal, index: 0 })
          }
          className="group relative w-full max-w-[300px] rounded-t-full border border-[#C6A25A]/80 bg-[#FAF6EE] p-2.5 shadow-[0_22px_50px_rgba(62,46,34,0.14)] focus:outline-none sm:max-w-[340px] sm:p-3"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full border border-[#E6DEC8] bg-[#EFE8DA]">
            <img
              src={heroSrc}
              alt={heroPhoto.label}
              onError={() => handlePhotoError(heroPhoto)}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3E2E22]/25 via-transparent to-transparent" />
          </div>
          <p className="mt-3 text-center font-serif italic text-xs text-[#3E2E22] sm:text-sm">
            {heroPhoto.label}
          </p>
        </motion.button>

        {/* ကျန် Proposal ပုံများကို ဘယ်/ညာ ခွဲပြခြင်း */}
        {restPhotos.length > 0 && (
          <div className="mt-8 w-full">
            {renderPolaroidGallery(restPhotos, "right")}
          </div>
        )}
      </div>
    );
  };

  return (
    <section
      id="our-story"
      style={{ backgroundImage: LACE_PATTERN_URI }}
      className="relative overflow-x-clip bg-[#FAF6EE] px-2.5 pt-10 pb-28 sm:px-6 sm:pb-32"
    >
      <div
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(250,246,238,0.15) 0%, rgba(250,246,238,0.85) 100%)",
        }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Top Section Header + Realistic Butterfly */}
        <div className="relative mx-auto max-w-2xl text-center">
          <RealisticButterfly
            idPrefix="bf-header"
            size={40}
            delay={0.2}
            landRotate={-16}
            flightFrom={{ x: 52, y: -32 }}
            className="absolute top-4 right-2 z-20 sm:top-5 sm:right-12"
          />

          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: LUXURY_EASE }}
            className="inline-block text-[10px] font-medium uppercase tracking-[0.36em] text-[#7A634A] sm:text-xs"
          >
            {t("AUNG PHYO KYAW & SU THANDAR", "အောင်ဖြိုးကျော် နှင့် ဆုသန္တာ")}
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.1, ease: LUXURY_EASE }}
            style={{
              fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
            }}
            className="mt-2.5 text-5xl font-normal leading-tight text-[#3E2E22] sm:text-6xl"
          >
            Our Story, Our Forever
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.2, ease: LUXURY_EASE }}
            className="mt-2 font-serif italic text-sm leading-relaxed text-[#5C4D3C] sm:text-base"
          >
            {t(
              "Every love story is beautiful, but ours is our favorite.",
              "အချစ်ဇာတ်လမ်းတိုင်း လှပကြပေမယ့် ကျွန်တော်တို့နှစ်ဦးရဲ့ ဇာတ်လမ်းလေးကတော့ အနှစ်သက်ဆုံးပါပဲ။"
            )}
          </motion.p>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.3, ease: LUXURY_EASE }}
            className="mx-auto mt-5 flex max-w-xs items-center justify-center gap-3"
          >
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C6A25A]" />
            <span className="text-xs text-[#9C7E4F]">✦</span>
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C6A25A]" />
          </motion.div>
        </div>

        {/* Center Luxury Golden Timeline + Story Chapters */}
        <div ref={timelineContainerRef} className="relative mt-14 sm:mt-20">
          {/* အလယ်တည့်တည့် ရွှေရောင် Timeline မျဉ်းလိုင်း + 4-Point Sparkle Marker */}
          <div className="pointer-events-none absolute top-0 bottom-0 left-1/2 z-0 w-[2px] -translate-x-1/2 bg-[#E8DEC8]">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full origin-top bg-gradient-to-b from-[#C6A25A] via-[#9C7E4F] to-[#3E2E22]"
            />

            {/* Scroll ဆွဲတိုင်း လိုက်ဆင်းမည့် Luxury 4-Point Sparkle */}
            <motion.div
              style={{ top: sparklePos }}
              className="absolute left-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
            >
              <div className="flex h-6 w-6 items-center justify-center rounded-full border border-[#C6A25A] bg-[#FAF6EE] shadow-[0_4px_12px_rgba(156,126,79,0.35)] sm:h-7 sm:w-7">
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-[#9C7E4F]">
                  <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
                </svg>
              </div>
            </motion.div>
          </div>

          {/* =========================================================
              အပိုင်း (၁) — 2019 — Where It All Began
             ========================================================= */}
          <div className="relative z-10 grid grid-cols-[1fr_42px_1fr] items-center gap-2 sm:grid-cols-[1fr_56px_1fr] sm:gap-4 md:grid-cols-[1fr_84px_1fr] md:gap-8">
            <motion.div
              initial={{ opacity: 0, y: 24, rotate: -1.5 }}
              whileInView={{ opacity: 1, y: 0, rotate: -1.5 }}
              whileHover={{ rotate: 0, y: -4 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.9, ease: LUXURY_EASE }}
              className="col-start-1 flex justify-end pr-1 sm:pr-2 md:pr-4"
            >
              <div className="group relative w-full max-w-[315px] rounded-[4px] border border-[#E6DEC8] bg-[#FFFFFF] p-1.5 pb-2.5 shadow-[0_20px_48px_rgba(62,46,34,0.12)] sm:p-2.5 sm:pb-4 md:p-3 md:pb-5">
                <span className="pointer-events-none absolute -top-2 left-1/2 z-10 h-3 w-10 -translate-x-1/2 bg-[#E8DEC8]/90 shadow-2xs sm:-top-2.5 sm:h-4 sm:w-14" />
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFE8DA]">
                  <img
                    src="/story-1.jpg"
                    alt="A special moment at our friends' wedding"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (!target.src.endsWith("/album-1.jpg")) {
                        target.src = "/album-1.jpg";
                      }
                    }}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <p className="mt-2 px-0.5 text-center font-serif italic text-[9px] leading-snug text-[#5C4D3C] sm:mt-3 sm:px-2 sm:text-xs md:text-sm">
                  {t(
                    "A special moment at our friends' wedding.",
                    "သူငယ်ချင်းများ၏ မင်္ဂလာပွဲမှ အမှတ်တရတစ်ခု"
                  )}
                </p>
              </div>
            </motion.div>

            {renderMilestoneMarker("01")}

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.9, delay: 0.12, ease: LUXURY_EASE }}
              className="col-start-3 pl-1 text-left sm:pl-3 md:pl-6"
            >
              <p className="text-[7px] font-medium uppercase tracking-[0.18em] text-[#9C7E4F] sm:text-[10px] sm:tracking-[0.28em] md:text-[11px] md:tracking-[0.32em]">
                {t("CHAPTER ONE · 2019", "အခန်း (၁) · ၂၀၁၉")}
              </p>

              <h3
                style={{
                  fontFamily:
                    "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                }}
                className="mt-1 text-2xl font-normal leading-tight text-[#3E2E22] sm:mt-2 sm:text-4xl md:text-5xl"
              >
                2019 — Where It All Began
              </h3>

              <div className="my-2 h-[1px] w-8 bg-[#C6A25A]/75 sm:my-3.5 sm:w-14" />

              <p className="max-w-md font-serif italic text-[10.5px] leading-relaxed text-[#4A3F35] sm:text-sm md:text-base">
                {t(
                  "We first crossed paths through mutual friends and began as friends, never imagining that one day we would become each other’s forever.",
                  "သူငယ်ချင်းများမှတစ်ဆင့် စတင်ဆုံစည်းခဲ့ကြပြီး ရိုးရိုးသူငယ်ချင်းများအဖြစ် စတင်ခဲ့ရာမှ တစ်နေ့တွင် တစ်ဦး၏ ထာဝရလက်တွဲဖော် ဖြစ်လာလိမ့်မည်ဟု မထင်မှတ်ခဲ့ကြပါ။"
                )}
              </p>
            </motion.div>
          </div>

          {/* =========================================================
              အပိုင်း (၂) — 2025 — Finally, Us. (ခရီးသွားအမှတ်တရများ)
             ========================================================= */}
          <div className="relative z-10 mt-20 sm:mt-28">
            <div className="grid grid-cols-[1fr_42px_1fr] items-center gap-2 sm:grid-cols-[1fr_56px_1fr] sm:gap-4 md:grid-cols-[1fr_84px_1fr] md:gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.85, ease: LUXURY_EASE }}
                className="col-start-1 pr-1 text-right sm:pr-3 md:pr-6"
              >
                <p className="text-[7px] font-medium uppercase tracking-[0.18em] text-[#9C7E4F] sm:text-[10px] sm:tracking-[0.28em]">
                  {t("CHAPTER TWO · 2025", "အခန်း (၂) · ၂၀၂၅")}
                </p>
                <h3
                  style={{
                    fontFamily:
                      "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                  }}
                  className="mt-1 text-2xl font-normal leading-tight text-[#3E2E22] sm:mt-2 sm:text-4xl md:text-5xl"
                >
                  Finally, Us.
                </h3>
              </motion.div>

              {renderMilestoneMarker("02")}

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.85, delay: 0.1, ease: LUXURY_EASE }}
                className="col-start-3 pl-1 text-left font-serif italic text-[10.5px] leading-relaxed text-[#4A3F35] sm:pl-3 sm:text-sm md:pl-6 md:text-base"
              >
                {t(
                  "Adventures side by side, collecting memories across hills, railways, and quiet beaches.",
                  "တောင်တန်းတွေ၊ မီးရထားလမ်းတွေနဲ့ ကမ်းခြေလေးတွေဆီ အတူတူသွားရင်း အမှတ်တရတွေ စုဆောင်းခဲ့ကြတယ်။"
                )}
              </motion.p>
            </div>

            {renderPolaroidGallery(TRAVEL_PHOTOS, "left")}
          </div>

          {/* =========================================================
              အပိုင်း (၃) — The Proposal (Arch Frame + Polaroids)
             ========================================================= */}
          <div className="relative z-10 mt-20 sm:mt-28">
            <div className="grid grid-cols-[1fr_42px_1fr] items-center gap-2 sm:grid-cols-[1fr_56px_1fr] sm:gap-4 md:grid-cols-[1fr_84px_1fr] md:gap-8">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.85, delay: 0.1, ease: LUXURY_EASE }}
                className="col-start-1 pr-1 text-right font-serif italic text-[10.5px] leading-relaxed text-[#4A3F35] sm:pr-3 sm:text-sm md:pr-6 md:text-base"
              >
                {t(
                  "One heartfelt question, one joyful yes, and the start of our forever.",
                  "ရင်ထဲက မေးခွန်းတစ်ခု၊ ပျော်ရွှင်စွာ လက်ခံလိုက်တဲ့ အဖြေတစ်ခုနဲ့ ကျွန်တော်တို့ရဲ့ ထာဝရအစ။"
                )}
              </motion.p>

              {renderMilestoneMarker("03")}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.85, ease: LUXURY_EASE }}
                className="col-start-3 pl-1 text-left sm:pl-3 md:pl-6"
              >
                <p className="text-[7px] font-medium uppercase tracking-[0.18em] text-[#9C7E4F] sm:text-[10px] sm:tracking-[0.28em]">
                  {t("CHAPTER THREE · THE PROPOSAL", "အခန်း (၃) · လက်ထပ်ခွင့်တောင်းခြင်း")}
                </p>
                <h3
                  style={{
                    fontFamily:
                      "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                  }}
                  className="mt-1 text-2xl font-normal leading-tight text-[#3E2E22] sm:mt-2 sm:text-4xl md:text-5xl"
                >
                  She Said Yes
                </h3>
              </motion.div>
            </div>

            {renderProposalShowcase()}
          </div>

          {/* =========================================================
              အပိုင်း (၄) — November 5, 2026 — Engagement & Signing
             ========================================================= */}
          <div className="relative z-10 mt-20 sm:mt-28">
            <div className="grid grid-cols-[1fr_42px_1fr] items-center gap-2 sm:grid-cols-[1fr_56px_1fr] sm:gap-4 md:grid-cols-[1fr_84px_1fr] md:gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.85, ease: LUXURY_EASE }}
                className="col-start-1 pr-1 text-right sm:pr-3 md:pr-6"
              >
                <p className="text-[7px] font-medium uppercase tracking-[0.18em] text-[#9C7E4F] sm:text-[10px] sm:tracking-[0.28em]">
                  {t("CHAPTER FOUR · NOV 5, 2026", "အခန်း (၄) · နိုဝင်ဘာ ၅၊ ၂၀၂၆")}
                </p>
                <h3
                  style={{
                    fontFamily:
                      "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                  }}
                  className="mt-1 text-2xl font-normal leading-tight text-[#3E2E22] sm:mt-2 sm:text-4xl md:text-5xl"
                >
                  Officially Ours
                </h3>
              </motion.div>

              {renderMilestoneMarker("04")}

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.85, delay: 0.1, ease: LUXURY_EASE }}
                className="col-start-3 pl-1 text-left font-serif italic text-[10.5px] leading-relaxed text-[#4A3F35] sm:pl-3 sm:text-sm md:pl-6 md:text-base"
              >
                {t(
                  "Blessed by both families as we signed our vows and promised a lifetime together.",
                  "နှစ်ဖက်မိဘများ၏ ကောင်းချီးမင်္ဂလာဖြင့် ထာဝရလက်တွဲရန် ကတိသစ္စာပြုခဲ့ကြပါသည်။"
                )}
              </motion.p>
            </div>

            {renderPolaroidGallery(ENGAGEMENT_PHOTOS, "left")}
          </div>
        </div>
      </div>

      {/* Lightbox Modal (ပုံနှိပ်ကြည့်ရန်) */}
      <AnimatePresence>
        {lightboxState && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxState(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A1E16]/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.28, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-md border border-[#D8C7A8] bg-[#FAF6EE] p-3 shadow-2xl sm:p-4"
            >
              <button
                type="button"
                onClick={() => setLightboxState(null)}
                className="absolute -top-3 -right-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#D8C7A8] bg-[#FAF6EE] text-sm font-medium text-[#3E2E22] shadow-md hover:bg-white"
              >
                ×
              </button>

              <div className="overflow-hidden rounded-sm bg-[#EFE8DA]">
                <img
                  src={
                    resolvedSrcMap[
                      lightboxState.items[lightboxState.index].key
                    ] || lightboxState.items[lightboxState.index].src
                  }
                  alt={lightboxState.items[lightboxState.index].label}
                  className="max-h-[75vh] w-full object-contain"
                />
              </div>

              <div className="mt-3 flex items-center justify-between px-1">
                <p className="font-serif italic text-sm text-[#3E2E22]">
                  {lightboxState.items[lightboxState.index].label}
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState((prev) =>
                        prev
                          ? {
                              ...prev,
                              index:
                                (prev.index - 1 + prev.items.length) %
                                prev.items.length,
                            }
                          : null
                      )
                    }
                    className="rounded-full border border-[#D8C7A8] px-3 py-1 text-xs text-[#3E2E22] hover:bg-[#EFE8DA]"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index + 1) % prev.items.length,
                            }
                          : null
                      )
                    }
                    className="rounded-full border border-[#D8C7A8] px-3 py-1 text-xs text-[#3E2E22] hover:bg-[#EFE8DA]"
                  >
                    ›
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
