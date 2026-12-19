"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Expand,
  Heart,
  X,
} from "lucide-react";
import { useLanguage } from "./LanguageContext";

interface PreweddingPhoto {
  id: number;
  src: string;
  captionEn: string;
  captionMy: string;
}

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

// public/prewedding-9.jpg မှ prewedding-25.jpg အထိ
const PREWEDDING_PHOTOS: PreweddingPhoto[] = [
  { id: 9, src: "/prewedding-9.jpg", captionEn: "Forever Starts Here", captionMy: "ထာဝရအစပြုရာ" },
  { id: 10, src: "/prewedding-10.jpg", captionEn: "Love in Every Glance", captionMy: "အကြည့်တိုင်းမှာ အချစ်တွေနဲ့" },
  { id: 11, src: "/prewedding-11.jpg", captionEn: "Side by Side", captionMy: "အမြဲတမ်း အတူတူ" },
  { id: 12, src: "/prewedding-12.jpg", captionEn: "Counting Down to Forever", captionMy: "မင်္ဂလာနေ့ရက်ဆီသို့" },
  { id: 13, src: "/prewedding-13.jpg", captionEn: "Pure Affection", captionMy: "ဖြူစင်သော မေတ္တာ" },
  { id: 14, src: "/prewedding-14.jpg", captionEn: "Walk With Me", captionMy: "အတူလျှောက်လှမ်းမယ့် ခရီး" },
  { id: 15, src: "/prewedding-15.jpg", captionEn: "Endless Smiles", captionMy: "အပြုံးများစွာနှင့် နေ့ရက်များ" },
  { id: 16, src: "/prewedding-16.jpg", captionEn: "Our Favorite Chapter", captionMy: "အနှစ်သက်ဆုံး ဘဝစာမျက်နှာ" },
  { id: 17, src: "/prewedding-17.jpg", captionEn: "Sweet Serenity", captionMy: "အေးချမ်းသာယာမှု" },
  { id: 18, src: "/prewedding-18.jpg", captionEn: "Together Always", captionMy: "ထာဝရ အတူတကွ" },
  { id: 19, src: "/prewedding-19.jpg", captionEn: "Sunlit Memories", captionMy: "နေရောင်ခြည်အောက်က အမှတ်တရ" },
  { id: 20, src: "/prewedding-20.jpg", captionEn: "Heart to Heart", captionMy: "နှလုံးသားချင်း နီးစပ်ရာ" },
  { id: 21, src: "/prewedding-21.jpg", captionEn: "A Love So True", captionMy: "စစ်မှန်သော အချစ်" },
  { id: 22, src: "/prewedding-22.jpg", captionEn: "Beyond the Horizon", captionMy: "မိုးကုပ်စက်ဝိုင်းဆီသို့" },
  { id: 23, src: "/prewedding-23.jpg", captionEn: "Sunset Over the Bridge", captionMy: "တံတားပေါ်က နေဝင်ဆည်းဆာ" },
  { id: 24, src: "/prewedding-24.jpg", captionEn: "Golden Reflections", captionMy: "ရွှေရောင်ပြန်လည်ထင်ဟပ်မှု" },
  { id: 25, src: "/prewedding-25.jpg", captionEn: "Whispers of the Wind", captionMy: "လေ၏အေးချမ်းသံများ" },
];

const INITIAL_VISIBLE_COUNT = 9;

export function PhotoAlbum() {
  const { language, t } = useLanguage();
  const [hiddenIds, setHiddenIds] = useState<Record<number, boolean>>({});
  const [showAll, setShowAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const validPhotos = PREWEDDING_PHOTOS.filter((p) => !hiddenIds[p.id]);
  const displayedPhotos = showAll
    ? validPhotos
    : validPhotos.slice(0, INITIAL_VISIBLE_COUNT);

  const handlePhotoError = (id: number) => {
    setHiddenIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % validPhotos.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + validPhotos.length) % validPhotos.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, validPhotos.length]);

  if (validPhotos.length === 0) return null;

  return (
    <section
      id="photo-album"
      className="relative overflow-hidden bg-[#FAF6EE] px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Subtle Ambient Champagne Gold Glow */}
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
            className="inline-flex items-center gap-2 rounded-full border border-[#C6A25A]/70 bg-[#FFFDF9] px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#3E2E22] shadow-2xs"
          >
            <Camera size={12} className="text-[#9C7E4F]" />
            <span>{t("PRE-WEDDING GALLERY", "မင်္ဂလာအကြို ဓာတ်ပုံပြခန်း")}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.1, ease: LUXURY_EASE }}
            style={{
              fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
            }}
            className="mt-3 text-5xl font-normal leading-tight text-[#3E2E22] sm:text-6xl"
          >
            Photo Album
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
            className="mx-auto my-5 flex max-w-[180px] items-center justify-center gap-3"
          >
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C6A25A]" />
            <Heart
              size={12}
              strokeWidth={1.5}
              className="fill-[#9C7E4F]/20 text-[#9C7E4F]"
            />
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
              "A curated collection of our cherished moments before forever begins.",
              "ထာဝရခရီးလမ်း မစတင်မီ ကျွန်တော်တို့၏ အမှတ်တရ ပုံရိပ်လေးများ"
            )}
          </motion.p>
        </div>

        {/* Luxury Editorial Gallery Grid */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:mt-14 sm:grid-cols-3 sm:gap-5 md:gap-6">
          {displayedPhotos.map((photo, index) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.75,
                delay: (index % 3) * 0.08,
                ease: LUXURY_EASE,
              }}
              whileHover={{ y: -5, transition: { duration: 0.3 } }}
              className="group relative flex flex-col overflow-hidden rounded-t-[120px] rounded-b-xl border border-[#C6A25A]/65 bg-[#FFFDF9] p-1.5 text-left shadow-[0_12px_30px_rgba(62,46,34,0.08)] transition-shadow hover:shadow-[0_20px_48px_rgba(62,46,34,0.14)] focus:outline-none sm:rounded-t-[150px] sm:p-2"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[112px] rounded-b-lg bg-[#EFE6D5] sm:rounded-t-[140px]">
                <img
                  src={photo.src}
                  alt={photo.captionEn}
                  loading="lazy"
                  onError={() => handlePhotoError(photo.id)}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Subtle inner gold sheen */}
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#C6A25A]/20" />

                {/* Hover Overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3E2E22]/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="pointer-events-none absolute right-2.5 bottom-2.5 hidden h-7 w-7 items-center justify-center rounded-full border border-[#C6A25A]/80 bg-[#3E2E22]/85 text-[#FAF6EE] opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:flex">
                  <Expand size={12} />
                </span>
              </div>

              <div className="px-1.5 pt-2.5 pb-1 text-center sm:pt-3 sm:pb-1.5">
                <p className="truncate font-serif italic text-[11px] text-[#3E2E22] sm:text-xs">
                  {t(photo.captionEn, photo.captionMy)}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* View All / Show Less Toggle Button */}
        {validPhotos.length > INITIAL_VISIBLE_COUNT && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-[#C6A25A] bg-[#3E2E22] px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#FAF6EE] shadow-[0_12px_28px_rgba(62,46,34,0.18)] transition hover:bg-[#2A1F16]"
            >
              {showAll ? (
                <>
                  {t("Show Fewer Photos", "ပုံအနည်းငယ်သာ ပြမည်")}
                  <ChevronUp size={15} />
                </>
              ) : (
                <>
                  {t(
                    `View All ${validPhotos.length} Photos`,
                    `ဓာတ်ပုံအားလုံး (${validPhotos.length} ပုံ) ကြည့်မည်`
                  )}
                  <ChevronDown size={15} />
                </>
              )}
            </button>
          </div>
        )}

        <p className="mt-5 text-center text-[10px] font-medium uppercase tracking-[0.28em] text-[#9C7E4F]">
          {t("TAP ANY PHOTO TO ENLARGE", "ပုံကြီးချဲ့ကြည့်ရန် ပုံပေါ်သို့ နှိပ်ပါ")}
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
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#261B13]/88 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.3, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-3xl border border-[#C6A25A]/75 bg-[#FFFDF9] p-2.5 shadow-2xl sm:p-3"
            >
              <img
                src={validPhotos[lightboxIndex].src}
                alt={validPhotos[lightboxIndex].captionEn}
                className="max-h-[75vh] w-auto rounded-2xl object-contain"
              />

              <div className="mt-3 flex items-center justify-between gap-3 px-2 pb-1 text-xs text-[#3E2E22]">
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

                <span className="text-center font-serif italic text-xs text-[#9C7E4F] sm:text-sm">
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
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#3E2E22]/90 text-[#FAF6EE] shadow transition hover:bg-[#2A1F16]"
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
