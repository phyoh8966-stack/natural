"use client";

import { motion } from "framer-motion";
import { Crown, Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageContext";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

interface StoryChapter {
  roman: string;
  year: string;
  titleEn: string;
  titleMy: string;
  descEn: string;
  descMy: string;
  image: string;
}

const STORY_CHAPTERS: StoryChapter[] = [
  {
    roman: "I",
    year: "2021",
    titleEn: "The First Encounter",
    titleMy: "ပထမဆုံး ဆုံဆည်းခြင်း",
    descEn:
      "What began as a quiet, unhurried afternoon quickly turned into hours of effortless conversation. In the warmth of shared laughter, two paths gently aligned.",
    descMy:
      "တိတ်ဆိတ်အေးချမ်းတဲ့ နေ့လယ်ခင်းတစ်ခုက စတင်ခဲ့တဲ့ တွေ့ဆုံမှုလေးဟာ မထင်မှတ်ဘဲ နာရီပေါင်းများစွာ မပြီးဆုံးနိုင်တဲ့ စကားဝိုင်းလေး ဖြစ်လာခဲ့ပါတယ်။",
    image: "/story-1.jpg",
  },
  {
    roman: "II",
    year: "2023",
    titleEn: "A Quiet Promise",
    titleMy: "တိတ်တဆိတ် ကတိကဝတ်",
    descEn:
      "Through changing seasons and countless small memories, our bond deepened into an unspoken certainty—a shared home found in each other’s presence.",
    descMy:
      "ပြောင်းလဲနေတဲ့ ရာသီတွေနဲ့ အမှတ်တရများစွာကြားမှာ တစ်ဦးနဲ့တစ်ဦး နားလည်မှုတွေ ပိုမိုနက်ရှိုင်းလာပြီး ဘဝရဲ့ အေးချမ်းရာ နေရာလေး ဖြစ်လာခဲ့ပါတယ်။",
    image: "/story-2.jpg",
  },
  {
    roman: "III",
    year: "2026",
    titleEn: "The Royal Beginning",
    titleMy: "ထာဝရ ခရီးလမ်းအစ",
    descEn:
      "With the blessings of our beloved families, we step gracefully into our forever chapter—ready to write a lifetime of love, honor, and joy together.",
    descMy:
      "ချစ်ခင်ရတဲ့ မိဘဆွေမျိုးများရဲ့ ကောင်းချီးမင်္ဂလာတွေနဲ့အတူ ချစ်ခြင်းမေတ္တာ၊ နားလည်မှုတွေ ပြည့်စုံတဲ့ ထာဝရခရီးလမ်းသစ်ကို အတူလျှောက်လှမ်းတော့မှာပါ။",
    image: "/story-3.jpg",
  },
];

export function OurStory() {
  const { language, t } = useLanguage();

  return (
    <section
      id="our-story"
      className="relative overflow-hidden bg-[#FAF6EE] px-4 py-24 sm:px-6 sm:py-32"
    >
      {/* Subtle Ambient Gold Glow */}
      <div
        style={{
          background:
            "radial-gradient(circle at 50% 20%, rgba(198,162,90,0.12) 0%, rgba(250,246,238,0) 65%)",
        }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Outer Double-Hairline Royal Frame */}
        <div className="rounded-[28px] border border-[#C6A25A]/50 bg-[#FFFDF9]/60 p-2 shadow-[0_20px_60px_rgba(62,46,34,0.06)] sm:p-3">
          <div className="rounded-[22px] border border-[#D8C7A8]/70 px-5 py-14 sm:px-10 sm:py-20 md:px-14">
            {/* =========================================================
                HEADER: ROYAL CREST + TITLE
               ========================================================= */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: LUXURY_EASE }}
              className="mx-auto max-w-xl text-center"
            >
              {/* Crown + Monogram Crest */}
              <div className="mx-auto flex flex-col items-center">
                <Crown
                  size={20}
                  strokeWidth={1.3}
                  className="text-[#9C7E4F]"
                />
                <span className="mt-1 font-serif text-xs tracking-[0.42em] text-[#3E2E22]">
                  A &amp; S
                </span>
              </div>

              <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.38em] text-[#9C7E4F] sm:text-xs">
                {t("A CHRONICLE OF LOVE", "ချစ်ခြင်းမေတ္တာ မှတ်တမ်း")}
              </p>

              <h2
                style={{
                  fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                }}
                className="mt-2 text-5xl font-normal leading-tight text-[#3E2E22] sm:text-6xl"
              >
                Our Story
              </h2>

              {/* Ornamental Gold Divider */}
              <div className="mx-auto my-5 flex max-w-[180px] items-center justify-center gap-3">
                <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C6A25A]" />
                <Sparkles size={12} className="text-[#9C7E4F]" />
                <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C6A25A]" />
              </div>

              <p
                className={`mx-auto max-w-md text-[#5C4D3C] ${
                  language === "my"
                    ? "font-myanmar text-xs leading-relaxed sm:text-sm"
                    : "font-serif italic text-sm leading-relaxed sm:text-base"
                }`}
              >
                {t(
                  "“Two souls, one timeless promise written across the seasons.”",
                  "“ရာသီအလီလီကို ဖြတ်သန်းရင်း အတူရေးဖွဲ့ခဲ့တဲ့ ကျွန်တော်တို့နှစ်ဦးရဲ့ ဇာတ်လမ်းလေး”"
                )}
              </p>
            </motion.div>

            {/* =========================================================
                ROYAL CHAPTERS (ALTERNATING EDITORIAL LAYOUT)
               ========================================================= */}
            <div className="mt-16 space-y-20 sm:mt-20 sm:space-y-28">
              {STORY_CHAPTERS.map((chapter, index) => {
                const isReversed = index % 2 === 1;

                return (
                  <motion.div
                    key={chapter.roman}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.9, ease: LUXURY_EASE }}
                    className={`grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14 ${
                      isReversed ? "md:[&>*:first-child]:order-2" : ""
                    }`}
                  >
                    {/* Royal Portrait Arch Photo */}
                    <div className="mx-auto w-full max-w-[330px]">
                      <div className="rounded-t-[170px] rounded-b-[12px] border border-[#C6A25A]/75 bg-[#FAF6EE] p-2 shadow-[0_18px_44px_rgba(62,46,34,0.1)]">
                        <div className="relative aspect-[4/4.8] w-full overflow-hidden rounded-t-[160px] rounded-b-[8px] bg-[#E8DFCE]">
                          <img
                            src={chapter.image}
                            alt={chapter.titleEn}
                            onError={(e) => {
                              // Fallback placeholder styling if image not yet added
                              e.currentTarget.style.opacity = "0";
                            }}
                            className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105"
                          />
                          {/* Subtle inner gold sheen */}
                          <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#C6A25A]/25" />
                        </div>
                      </div>
                    </div>

                    {/* Chapter Text Block */}
                    <div
                      className={`text-center ${
                        isReversed ? "md:text-right" : "md:text-left"
                      }`}
                    >
                      {/* Roman Numeral & Year */}
                      <div
                        className={`flex items-center justify-center gap-3 ${
                          isReversed ? "md:justify-end" : "md:justify-start"
                        }`}
                      >
                        <span className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#9C7E4F]">
                          CHAPTER {chapter.roman}
                        </span>
                        <span className="h-[1px] w-8 bg-[#C6A25A]/75" />
                        <span className="font-serif text-sm tracking-[0.2em] text-[#3E2E22]">
                          {chapter.year}
                        </span>
                      </div>

                      {/* Title */}
                      <h3
                        style={{
                          fontFamily:
                            language === "my"
                              ? undefined
                              : "'Cormorant Garamond', Georgia, serif",
                        }}
                        className={`mt-3 font-medium text-[#3E2E22] ${
                          language === "my"
                            ? "font-myanmar text-2xl sm:text-3xl"
                            : "text-3xl tracking-[0.04em] sm:text-4xl"
                        }`}
                      >
                        {t(chapter.titleEn, chapter.titleMy)}
                      </h3>

                      {/* Gold Accent Line */}
                      <div
                        className={`mx-auto my-4 h-[1px] w-14 bg-[#C6A25A]/75 ${
                          isReversed
                            ? "md:mr-0 md:ml-auto"
                            : "md:ml-0 md:mr-auto"
                        }`}
                      />

                      {/* Story Paragraph */}
                      <p
                        className={`mx-auto max-w-md text-[#5C4D3C] md:mx-0 ${
                          isReversed ? "md:ml-auto" : "md:mr-auto"
                        } ${
                          language === "my"
                            ? "font-myanmar text-xs leading-[1.9] sm:text-sm"
                            : "font-serif text-sm leading-[1.85] sm:text-[15px]"
                        }`}
                      >
                        {t(chapter.descEn, chapter.descMy)}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* =========================================================
                BOTTOM ROYAL SEAL
               ========================================================= */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: LUXURY_EASE }}
              className="mt-20 flex flex-col items-center text-center"
            >
              <div className="mx-auto mb-4 flex w-36 items-center justify-center gap-3">
                <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C6A25A]" />
                <Sparkles size={11} className="text-[#9C7E4F]" />
                <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C6A25A]" />
              </div>
              <p className="font-serif text-[10px] uppercase tracking-[0.34em] text-[#9C7E4F]">
                {t("AND SO OUR FOREVER BEGINS", "ထာဝရခရီးလမ်း စတင်ပါပြီ")}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
