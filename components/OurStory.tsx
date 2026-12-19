"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useLanguage } from "./LanguageContext";

interface StoryMoment {
  id: number;
  src: string;
  year: string;
  titleEn: string;
  titleMy: string;
  tilt: number;
}

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

// 🔽 public/ folder ထဲက ပုံဖိုင်နာမည်တွေနဲ့ စာသားတွေကို ဤနေရာတွင် ပြင်ဆင်နိုင်ပါသည်
const ROW_ONE_MOMENTS: StoryMoment[] = [
  {
    id: 1,
    src: "/story-1.jpg",
    year: "2021",
    titleEn: "First Met",
    titleMy: "ပထမဆုံးဆုံတွေ့မှု",
    tilt: -2.2,
  },
  {
    id: 2,
    src: "/story-2.jpg",
    year: "2022",
    titleEn: "First Date",
    titleMy: "ပထမဆုံးအမှတ်တရ",
    tilt: 1.8,
  },
  {
    id: 3,
    src: "/story-3.jpg",
    year: "2023",
    titleEn: "First Trip",
    titleMy: "အတူတူခရီးထွက်ခဲ့စဉ်",
    tilt: -1.6,
  },
  {
    id: 4,
    src: "/story-4.jpg",
    year: "2024",
    titleEn: "Growing Together",
    titleMy: "အတူတူဖြတ်သန်းခဲ့စဉ်",
    tilt: 2.0,
  },
];

const ROW_TWO_MOMENTS: StoryMoment[] = [
  {
    id: 5,
    src: "/story-5.jpg",
    year: "2025",
    titleEn: "Our Promise",
    titleMy: "ကတိသစ္စာပြုခဲ့စဉ်",
    tilt: 1.7,
  },
  {
    id: 6,
    src: "/story-6.jpg",
    year: "2026",
    titleEn: "She Said Yes",
    titleMy: "လက်ထပ်ခွင့်တောင်းခဲ့စဉ်",
    tilt: -2.0,
  },
  {
    id: 7,
    src: "/story-7.jpg",
    year: "2027",
    titleEn: "Forever Begins",
    titleMy: "ထာဝရခရီးလမ်းအစ",
    tilt: 1.5,
  },
];


function FairyLightRow({
  moments,
  rowIndex,
  showClosingNote = false,
}: {
  moments: StoryMoment[];
  rowIndex: number;
  showClosingNote?: boolean;
}) {
  const { language, t } = useLanguage();

  return (
    <div className="relative pt-6 sm:pt-8">
      {/* Fairy Light String (ကြိုးတန်းနှင့် မီးသီးလေးများ) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-5 z-10 flex items-center justify-between sm:top-6"
      >
        {/* String Wire */}
        <div className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-gradient-to-r from-[#C6A25A]/40 via-[#9C7E4F] to-[#C6A25A]/40" />

        {/* Glowing Bulbs */}
        {Array.from({ length: 11 }).map((_, i) => (
          <motion.span
            key={i}
            animate={{
              opacity: [0.55, 1, 0.65],
              scale: [0.9, 1.15, 0.95],
            }}
            transition={{
              duration: 2.4 + (i % 3) * 0.6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.22 + rowIndex * 0.5,
            }}
            className="relative h-2 w-2 rounded-full bg-[#FFF2C2] shadow-[0_0_8px_3px_rgba(229,198,117,0.85)] sm:h-2.5 sm:w-2.5"
          />
        ))}
      </div>

      {/* Hanging Polaroid Grid */}
      <div
        className={`relative z-20 grid gap-3 sm:gap-5 ${
          showClosingNote
            ? "grid-cols-2 md:grid-cols-4"
            : "grid-cols-2 md:grid-cols-4"
        }`}
      >
        {moments.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 22, rotate: item.tilt }}
            whileInView={{ opacity: 1, y: 0, rotate: item.tilt }}
            viewport={{ once: true, amount: 0.15 }}
            whileHover={{
              rotate: 0,
              y: -6,
              scale: 1.03,
              transition: { duration: 0.3, ease: LUXURY_EASE },
            }}
            transition={{
              duration: 0.75,
              delay: idx * 0.08,
              ease: LUXURY_EASE,
            }}
            className="flex flex-col items-center"
          >
            {/* Wooden Clothespin (သစ်သားကလစ်) */}
            <div
              aria-hidden="true"
              className="relative z-30 -mb-2 h-5 w-2 rounded-[2px] border border-[#7D5E2A] bg-gradient-to-b from-[#DFC07C] via-[#B88E3D] to-[#8C6825] shadow-[0_3px_6px_rgba(62,46,34,0.28)] sm:h-6 sm:w-2.5"
            >
              <div className="mx-auto mt-2 h-[1.5px] w-full bg-[#4A3818]/50 sm:mt-2.5" />
            </div>

            {/* Polaroid Card */}
            <div className="w-full rounded-[3px] border border-[#E6DAC2] bg-[#FFFFFF] p-2 pb-3 text-center shadow-[0_12px_28px_rgba(62,46,34,0.12)] sm:p-2.5 sm:pb-4">
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#EFE6D5]">
                <img
                  src={item.src}
                  alt={item.titleEn}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
                />
              </div>

              <div className="mt-2 sm:mt-2.5">
                <p className="font-serif text-[10px] font-semibold tracking-[0.22em] text-[#9C7E4F] sm:text-[11px]">
                  {item.year}
                </p>
                <p
                  className={`mt-0.5 truncate text-[#3E2E22] ${
                    language === "my"
                      ? "font-myanmar text-[10px] sm:text-xs"
                      : "font-serif italic text-xs sm:text-sm"
                  }`}
                >
                  {t(item.titleEn, item.titleMy)}
                </p>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Closing Note Card (ပုံထဲက ညာဘက်အောက်နားက စာသားလေး) */}
        {showClosingNote && (
          <motion.div
            initial={{ opacity: 0, y: 20, rotate: 1.5 }}
            whileInView={{ opacity: 1, y: 0, rotate: 1.5 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.25, ease: LUXURY_EASE }}
            className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#C6A25A]/75 bg-[#FAF6EE]/80 px-4 py-8 text-center"
          >
            <Heart
              size={16}
              strokeWidth={1.5}
              className="mb-3 fill-[#C6A25A]/20 text-[#9C7E4F]"
            />
            <p
              style={{
                fontFamily:
                  language === "en"
                    ? "'Pinyon Script', 'Monsieur La Doulaise', cursive"
                    : "inherit",
              }}
              className={`leading-snug text-[#3E2E22] ${
                language === "en"
                  ? "text-2xl sm:text-3xl"
                  : "font-myanmar text-xs font-medium leading-relaxed sm:text-sm"
              }`}
            >
              {t(
                "Thank you for being a part of our story",
                "ကျွန်တော်တို့ရဲ့ အချစ်ပုံပြင်ထဲ ပါဝင်ပေးလို့ ကျေးဇူးတင်ပါတယ်"
              )}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export function OurStory() {
  const { language, t } = useLanguage();

  return (
    <section
      id="our-story"
      className="relative overflow-hidden bg-[#FAF6EE] px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Subtle Ambient Warm Glow */}
      <div
        style={{
          background:
            "radial-gradient(circle at 50% 40%, rgba(198,162,90,0.16) 0%, rgba(250,246,238,0) 70%)",
        }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Framed Love Story Board */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.9, ease: LUXURY_EASE }}
          className="rounded-[28px] border border-[#C6A25A]/75 bg-[#FFFDF9] p-2.5 shadow-[0_24px_65px_rgba(62,46,34,0.1)] sm:p-3.5"
        >
          <div className="rounded-[20px] border border-[#E5D7BE] bg-gradient-to-b from-[#FAF5EA] via-[#FFFDF9] to-[#F6EFE0] px-4 py-12 sm:px-8 sm:py-16 md:px-12">
            {/* Board Header */}
            <div className="text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.38em] text-[#3E2E22] sm:text-xs">
                {t("OUR LOVE STORY", "ကျွန်တော်တို့၏ အချစ်ပုံပြင်")}
              </p>

              <h2
                style={{
                  fontFamily:
                    language === "en"
                      ? "'Pinyon Script', 'Monsieur La Doulaise', cursive"
                      : "inherit",
                }}
                className={`mt-1.5 font-normal text-[#9C7E4F] ${
                  language === "en"
                    ? "text-4xl sm:text-5xl"
                    : "font-myanmar text-sm sm:text-base"
                }`}
              >
                {t(
                  "every chapter led us here",
                  "အမှတ်တရ စာမျက်နှာတိုင်းက ဒီနေ့ရက်ဆီသို့"
                )}
              </h2>

              <div className="mx-auto mt-3 flex max-w-[160px] items-center justify-center gap-3">
                <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C6A25A]" />
                <Heart
                  size={11}
                  strokeWidth={1.5}
                  className="fill-[#C6A25A]/25 text-[#9C7E4F]"
                />
                <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C6A25A]" />
              </div>
            </div>

            {/* Two Fairy-Light Polaroid Rows */}
            <div className="mt-10 space-y-12 sm:mt-12 sm:space-y-16">
              <FairyLightRow moments={ROW_ONE_MOMENTS} rowIndex={0} />
              <FairyLightRow
                moments={ROW_TWO_MOMENTS}
                rowIndex={1}
                showClosingNote
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
