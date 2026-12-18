"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Car,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Compass,
  Expand,
  MapPin,
  X,
} from "lucide-react";
import { useLanguage } from "./LanguageContext";

interface PreweddingPhoto {
  id: number;
  src: string;
  captionEn: string;
  captionMy: string;
  tilt: number;
}

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

// public/prewedding-1.jpg မှ prewedding-23.jpg အထိ (၂၃ ပုံ)
const PREWEDDING_PHOTOS: PreweddingPhoto[] = [
  { id: 9, src: "/prewedding-9.jpg", captionEn: "Forever Starts Here", captionMy: "ထာဝရအစပြုရာ", tilt: -1.9 },
  { id: 10, src: "/prewedding-10.jpg", captionEn: "Love in Every Glance", captionMy: "အကြည့်တိုင်းမှာ အချစ်တွေနဲ့", tilt: 1.8 },
  { id: 11, src: "/prewedding-11.jpg", captionEn: "Side by Side", captionMy: "အမြဲတမ်း အတူတူ", tilt: -1.6 },
  { id: 12, src: "/prewedding-12.jpg", captionEn: "Counting Down to Forever", captionMy: "မင်္ဂလာနေ့ရက်ဆီသို့", tilt: 2.2 },
  { id: 13, src: "/prewedding-13.jpg", captionEn: "Pure Affection", captionMy: "ဖြူစင်သော မေတ္တာ", tilt: -2.1 },
  { id: 14, src: "/prewedding-14.jpg", captionEn: "Walk With Me", captionMy: "အတူလျှောက်လှမ်းမယ့် ခရီး", tilt: 1.5 },
  { id: 15, src: "/prewedding-15.jpg", captionEn: "Endless Smiles", captionMy: "အပြုံးများစွာနှင့် နေ့ရက်များ", tilt: -1.7 },
  { id: 16, src: "/prewedding-16.jpg", captionEn: "Our Favorite Chapter", captionMy: "အနှစ်သက်ဆုံး ဘဝစာမျက်နှာ", tilt: 1.9 },
  { id: 17, src: "/prewedding-17.jpg", captionEn: "Sweet Serenity", captionMy: "အေးချမ်းသာယာမှု", tilt: -2.0 },
  { id: 18, src: "/prewedding-18.jpg", captionEn: "Together Always", captionMy: "ထာဝရ အတူတကွ", tilt: 1.7 },
  { id: 19, src: "/prewedding-19.jpg", captionEn: "Sunlit Memories", captionMy: "နေရောင်ခြည်အောက်က အမှတ်တရ", tilt: -1.5 },
  { id: 20, src: "/prewedding-20.jpg", captionEn: "Heart to Heart", captionMy: "နှလုံးသားချင်း နီးစပ်ရာ", tilt: 2.1 },
  { id: 21, src: "/prewedding-21.jpg", captionEn: "A Love So True", captionMy: "စစ်မှန်သော အချစ်", tilt: -1.8 },
  { id: 22, src: "/prewedding-22.jpg", captionEn: "Beyond the Horizon", captionMy: "မိုးကုပ်စက်ဝိုင်းဆီသို့", tilt: 1.6 },
  { id: 23, src: "/prewedding-23.jpg", captionEn: "Sunset Over the Bridge", captionMy: "တံတားပေါ်က နေဝင်ဆည်းဆာ", tilt: -1.9 },
  { id: 24, src: "/prewedding-24.jpg", captionEn: "Golden Reflections", captionMy: "ရွှေရောင်ပြန်လည်ထင်ဟပ်မှု", tilt: 2.0 },
  { id: 25, src: "/prewedding-25.jpg", captionEn: "Whispers of the Wind", captionMy: "လေ၏အေးချမ်းသံများ", tilt: -1.7 },
];

const ROW_MILESTONES = [
  { code: "KM 01", titleEn: "FIRST DEPARTURE", titleMy: "ခရီးစဉ် အစ" },
  { code: "KM 02", titleEn: "GOLDEN ROUTE", titleMy: "ရွှေရောင်လမ်းကြောင်း" },
  { code: "KM 03", titleEn: "SCENIC VISTA", titleMy: "ရှုခင်းသာမှတ်တိုင်" },
  { code: "KM 04", titleEn: "ROYAL HERITAGE", titleMy: "ကျက်သရေမင်္ဂလာ" },
  { code: "KM 05", titleEn: "HORIZON LINE", titleMy: "မိုးကုပ်စက်ဝိုင်း" },
  { code: "KM 06", titleEn: "COASTAL BREEZE", titleMy: "လေပြေညင်းလမ်း" },
  { code: "KM 07", titleEn: "SUNSET HARBOR", titleMy: "နေဝင်ဆည်းဆာဆိပ်ကမ်း" },
  { code: "KM 08", titleEn: "DESTINATION 2027", titleMy: "ထာဝရပန်းတိုင်" },
];

const INITIAL_VISIBLE_COUNT = 9; // အစပိုင်းတွင် ၃ တန်း (၉ ပုံ) ပြမည်

function chunkIntoRows<T>(items: T[], size: number): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size));
  }
  return rows;
}

export function PhotoAlbum() {
  const { language, t } = useLanguage();
  const [hiddenIds, setHiddenIds] = useState<Record<number, boolean>>({});
  const [showAll, setShowAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const validPhotos = PREWEDDING_PHOTOS.filter((p) => !hiddenIds[p.id]);
  const displayedPhotos = showAll
    ? validPhotos
    : validPhotos.slice(0, INITIAL_VISIBLE_COUNT);

  const photoRows = chunkIntoRows(displayedPhotos, 3);

  const handlePhotoError = (id: number) => {
    setHiddenIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  if (validPhotos.length === 0) return null;

  return (
    <section
      id="photo-album"
      className="relative overflow-hidden bg-[#FAF6EE] px-4 pt-10 pb-28 sm:px-6 sm:pb-32"
    >
      {/* Subtle Ambient Champagne Radial Glow */}
      <div
        style={{
          background:
            "radial-gradient(circle at 50% 35%, rgba(198,162,90,0.14) 0%, rgba(250,246,238,0) 70%)",
        }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: LUXURY_EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-[#C6A25A]/70 bg-[#FFFDF9] px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#1E3B2F] shadow-2xs"
          >
            <Car size={13} className="text-[#8E6E35]" />
            <span>
              {t(
                "GRAND TOUR · PRE-WEDDING LOGBOOK",
                "မင်္ဂလာအကြို ခရီးသွားမှတ်တမ်း"
              )}
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.1, ease: LUXURY_EASE }}
            style={{
              fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
            }}
            className="mt-3 text-5xl font-normal leading-tight text-[#1E3B2F] sm:text-6xl"
          >
            Before the forever begins.
          </motion.h2>

          {language === "my" && (
            <p className="font-myanmar mt-1 text-sm font-semibold text-[#5C4D3C]">
              ထာဝရခရီးလမ်း မစတင်မီ အမှတ်တရပုံရိပ်များ
            </p>
          )}

          {/* Fine Gold Ornamental Divider */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.2, ease: LUXURY_EASE }}
            className="mx-auto my-5 flex max-w-[220px] items-center justify-center gap-3"
          >
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C6A25A]" />
            <Compass size={14} className="text-[#8E6E35]" />
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C6A25A]" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 0.25, ease: LUXURY_EASE }}
            className="font-serif italic text-xs leading-relaxed text-[#5C4D3C] sm:text-sm"
          >
            {t(
              "Scenic stops along our journey to January 3, 2027 — pinned like travel postcards along the route.",
              "၂၀၂၇ ခုနှစ်၊ ဇန်နဝါရီလ (၃) ရက်နေ့ မင်္ဂလာပန်းတိုင်ဆီသို့ ခရီးစဉ်တစ်လျှောက် အမှတ်တရ ပို့စကတ်များ"
            )}
          </motion.p>
        </div>

        {/* =========================================================
            TRANSPORTATION SCENIC ROUTE LINES + HANGING POLAROID POSTCARDS
           ========================================================= */}
        <div className="mt-14 space-y-16 sm:space-y-20">
          {photoRows.map((rowPhotos, rowIndex) => {
            const milestone =
              ROW_MILESTONES[rowIndex % ROW_MILESTONES.length];

            return (
              <div key={rowIndex} className="relative">
                {/* အပေါ်ပိုင်း Scenic Route Cable Line + Milestone Header */}
                <div className="relative flex items-center justify-between px-1 sm:px-3">
                  {/* Left Anchor Pin (Compass Emblem) */}
                  <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C6A25A] bg-[#1E3B2F] text-[#E5C675] shadow-xs">
                    <Compass size={14} />
                  </div>

                  {/* Center Route Cable + Milestone Pill */}
                  <div className="relative flex flex-1 items-center justify-center">
                    {/* Curved/Taut Gold Route Line */}
                    <div className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-gradient-to-r from-[#C6A25A] via-[#8E6E35]/70 to-[#C6A25A]" />
                    <div
                      style={{
                        backgroundImage:
                          "repeating-linear-gradient(to right, #1E3B2F 0px, #1E3B2F 6px, transparent 6px, transparent 12px)",
                      }}
                      className="absolute inset-x-4 top-[calc(50%+3px)] h-[1px] opacity-35"
                    />

                    {/* Route Milestone Tag */}
                    <div className="relative z-10 inline-flex items-center gap-2 rounded-full border border-[#C6A25A]/80 bg-[#FFFDF9] px-3.5 py-1 shadow-2xs">
                      <span className="font-mono text-[9px] font-bold tracking-widest text-[#1E3B2F]">
                        {milestone.code}
                      </span>
                      <span className="h-1 w-1 rounded-full bg-[#C6A25A]" />
                      <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#8E6E35]">
                        {t(milestone.titleEn, milestone.titleMy)}
                      </span>
                    </div>
                  </div>

                  {/* Right Anchor Pin (Destination Pin) */}
                  <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C6A25A] bg-[#1E3B2F] text-[#E5C675] shadow-xs">
                    <MapPin size={14} />
                  </div>
                </div>

                {/* ကြိုးတန်းပေါ်တွင် ကလစ်လေးများဖြင့် ချိတ်ဆွဲထားသော Polaroid ဓာတ်ပုံ ၃ ပုံ */}
                <div className="grid grid-cols-3 gap-2 sm:gap-4 md:gap-6">
                  {rowPhotos.map((photo, colIndex) => {
                    const globalIndex = rowIndex * 3 + colIndex;

                    return (
                      <motion.div
                        key={photo.id}
                        initial={{ opacity: 0, y: 24, rotate: photo.tilt }}
                        whileInView={{ opacity: 1, y: 0, rotate: photo.tilt }}
                        whileHover={{
                          y: -6,
                          rotate: 0,
                          scale: 1.03,
                          transition: { duration: 0.35, ease: LUXURY_EASE },
                        }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{
                          duration: 0.8,
                          delay: colIndex * 0.1,
                          ease: LUXURY_EASE,
                        }}
                        className="relative flex flex-col items-center"
                      >
                        {/* ကြိုးတန်းနှင့် ချိတ်ထားသည့် သစ်သားကလစ် (Wooden Clothespin) */}
                        <div
                          aria-hidden="true"
                          className="relative z-20 flex flex-col items-center"
                        >
                          <div className="h-4 w-2 rounded-[2px] border border-[#7D5E2A] bg-gradient-to-b from-[#D7B36A] via-[#B88E3D] to-[#8E6B29] shadow-[0_3px_6px_rgba(30,24,18,0.28)] sm:h-6 sm:w-2.5">
                            <div className="mx-auto mt-1.5 h-[1.5px] w-full bg-[#4A3818]/60 sm:mt-2.5" />
                          </div>
                        </div>

                        {/* Polaroid Photo Card */}
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(globalIndex)}
                          className="group relative -mt-1.5 w-full rounded-[4px] border border-[#E5DCC9] bg-[#FFFFFF] p-1.5 pb-2 text-left shadow-[0_12px_28px_rgba(38,30,22,0.12)] transition-shadow hover:shadow-[0_24px_52px_rgba(30,59,47,0.18)] focus:outline-none sm:-mt-2 sm:p-3 sm:pb-4.5 sm:shadow-[0_18px_42px_rgba(38,30,22,0.13)]"
                        >
                          <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFE8DA]">
                            <img
                              src={photo.src}
                              alt={photo.captionEn}
                              loading="lazy"
                              onError={() => handlePhotoError(photo.id)}
                              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />

                            {/* Hover Overlay */}
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E3B2F]/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                            <span className="pointer-events-none absolute right-2.5 bottom-2.5 hidden h-7 w-7 items-center justify-center rounded-full border border-[#C6A25A]/80 bg-[#1E3B2F]/85 text-[#FAF6EE] opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:flex">
                              <Expand size={12} />
                            </span>
                          </div>

                          {/* Postcard Bottom Caption + Stop Number */}
                          <div className="mt-1.5 flex items-center justify-between gap-1 px-0.5 sm:mt-3 sm:gap-2 sm:px-1">
                            <span className="truncate font-serif italic text-[9px] leading-tight text-[#4A3F35] sm:text-xs">
                              {t(photo.captionEn, photo.captionMy)}
                            </span>
                            <span className="hidden shrink-0 rounded-full border border-[#C6A25A]/55 bg-[#FAF6EE] px-2 py-0.5 font-mono text-[8px] font-semibold tracking-wider text-[#8E6E35] sm:inline-block">
                              #{String(photo.id).padStart(2, "0")}
                            </span>
                          </div>
                        </button>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* View All / Show Less Toggle Button */}
        {validPhotos.length > INITIAL_VISIBLE_COUNT && (
          <div className="mt-14 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-[#C6A25A] bg-[#1E3B2F] px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#FAF6EE] shadow-[0_12px_28px_rgba(30,59,47,0.2)] transition hover:bg-[#152B22]"
            >
              {showAll ? (
                <>
                  {t("Show Fewer Stops", "ပုံအနည်းငယ်သာ ပြမည်")}
                  <ChevronUp size={15} />
                </>
              ) : (
                <>
                  {t(
                    `View All ${validPhotos.length} Journey Photos`,
                    `ခရီးစဉ်ပုံအားလုံး (${validPhotos.length} ပုံ) ကြည့်မည်`
                  )}
                  <ChevronDown size={15} />
                </>
              )}
            </button>
          </div>
        )}

        <p className="mt-5 text-center text-[10px] font-medium uppercase tracking-[0.28em] text-[#8E6E35]">
          {t("TAP ANY POSTCARD TO ENLARGE", "ပုံကြီးချဲ့ကြည့်ရန် ပုံပေါ်သို့ နှိပ်ပါ")}
        </p>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && validPhotos[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#1A1613]/88 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-3xl border border-[#C6A25A]/75 bg-[#FFFDF9] p-2.5 shadow-2xl sm:p-3"
            >
              <img
                src={validPhotos[lightboxIndex].src}
                alt={validPhotos[lightboxIndex].captionEn}
                className="max-h-[75vh] w-auto rounded-2xl object-contain"
              />

              <div className="mt-3 flex items-center justify-between gap-3 px-2 pb-1 text-xs text-[#4A3F35]">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + validPhotos.length) %
                        validPhotos.length
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-full border border-[#D8C7A8] px-4 py-1.5 font-medium transition hover:bg-[#FAF6EE]"
                >
                  <ChevronLeft size={14} />
                  {t("Prev", "ရှေ့ပုံ")}
                </button>

                <span className="text-center font-serif italic text-xs text-[#8E6E35] sm:text-sm">
                  {t(
                    validPhotos[lightboxIndex].captionEn,
                    validPhotos[lightboxIndex].captionMy
                  )}{" "}
                  · {lightboxIndex + 1} / {validPhotos.length}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % validPhotos.length)
                  }
                  className="inline-flex items-center gap-1 rounded-full border border-[#D8C7A8] px-4 py-1.5 font-medium transition hover:bg-[#FAF6EE]"
                >
                  {t("Next", "နောက်ပုံ")}
                  <ChevronRight size={14} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#1E3B2F]/90 text-[#FAF6EE] shadow transition hover:bg-[#1E3B2F]"
              >
                <X size={16} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}