"use client";

import { motion } from "framer-motion";
import { Feather, Heart } from "lucide-react";
import { useLanguage } from "./LanguageContext";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export function LoveNote() {
  const { language, t } = useLanguage();

  return (
    <section
      id="love-note"
      className="relative overflow-hidden bg-[#FAF6EE] px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Subtle Ambient Gold Glow */}
      <div
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(198,162,90,0.13) 0%, rgba(250,246,238,0) 70%)",
        }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Section Heading */}
        <div className="text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: LUXURY_EASE }}
            className="text-[10px] font-semibold uppercase tracking-[0.36em] text-[#9C7E4F] sm:text-xs"
          >
            {t("FROM OUR HEARTS TO YOURS", "ရင်တွင်းဖြစ် အမှတ်တရ စကားလွှာ")}
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.1, ease: LUXURY_EASE }}
            style={{
              fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
            }}
            className="mt-2 text-5xl font-normal leading-tight text-[#3E2E22] sm:text-6xl"
          >
            Love Notes
          </motion.h2>

          {language === "my" && (
            <p className="font-myanmar mt-1 text-sm font-semibold text-[#5C4D3C]">
              အချစ်စာလွှာနှင့် ကတိသစ္စာစကား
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
        </div>

        {/* Open Stationery Spread (One Luxury Frame with Center Wax Seal) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: LUXURY_EASE }}
          className="relative mt-10 rounded-[28px] border border-[#C6A25A]/70 bg-[#FFFDF9] p-2.5 shadow-[0_24px_60px_rgba(62,46,34,0.09)] sm:p-3"
        >
          {/* Center Wax Seal (Desktop Only) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 md:flex"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#C6A25A] bg-[#3E2E22] shadow-[0_10px_28px_rgba(62,46,34,0.22)]">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-dashed border-[#C6A25A]/60">
                <span
                  style={{
                    fontFamily:
                      "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                  }}
                  className="text-2xl leading-none text-[#E5C675]"
                >
                  A&amp;S
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 rounded-[21px] border border-[#E5D7BE] md:grid-cols-2">
            {/* Groom's Note (Left Page) */}
            <article className="group relative flex flex-col justify-between border-b border-[#E5D7BE] px-7 py-10 transition-colors hover:bg-[#FAF6EE]/40 sm:px-10 sm:py-12 md:border-r md:border-b-0 md:pr-14">
              {/* Oversized Background Quote Mark */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 left-5 font-serif text-7xl leading-none text-[#C6A25A]/20 select-none"
              >
                &ldquo;
              </span>

              <div className="relative z-10">
                <div className="mb-6 flex items-center justify-between text-[#9C7E4F]">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.28em]">
                    {t("GROOM'S VOW", "သတို့သား၏ ရင်တွင်းစကား")}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C6A25A]/60 bg-[#FAF6EE]">
                    <Feather size={14} strokeWidth={1.5} />
                  </span>
                </div>

                <p
                  className={`text-[#3E2E22]/90 ${
                    language === "my"
                      ? "font-myanmar text-xs leading-[1.95] sm:text-sm sm:leading-[2.05]"
                      : "font-serif italic text-sm leading-relaxed sm:text-base"
                  }`}
                >
                  {t(
                    "From the very first day our paths crossed, you became my calm in every storm and my greatest joy. I promise to stand beside you, cherish every ordinary moment, and love you endlessly for all the days of our lives.",
                    "စတင်ဆုံတွေ့ခဲ့တဲ့ နေ့ရက်ကစပြီး မင်းဟာ ကိုယ့်ဘဝရဲ့ အငြိမ်းချမ်းဆုံး နားခိုရာနဲ့ အကြီးမားဆုံး ပျော်ရွှင်မှု ဖြစ်ခဲ့ပါတယ်။ ဘဝတစ်လျှောက်လုံး မင်းဘေးမှာ အမြဲရပ်တည်ပြီး တန်ဖိုးထား ချစ်မြတ်နိုးသွားပါ့မယ်လို့ ကတိပြုပါတယ်။"
                  )}
                </p>
              </div>

              <div className="relative z-10 mt-8 border-t border-dashed border-[#DFD2BA] pt-5">
                <p
                  style={{
                    fontFamily:
                      language === "en"
                        ? "'Pinyon Script', 'Monsieur La Doulaise', cursive"
                        : "inherit",
                  }}
                  className={`leading-none text-[#3E2E22] ${
                    language === "en"
                      ? "text-3xl sm:text-4xl"
                      : "font-myanmar text-base font-bold sm:text-lg"
                  }`}
                >
                  {t("Groom", "သတို့သား")}
                </p>
                <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.24em] text-[#9C7E4F]">
                  {t("To My Beloved", "ချစ်ရသူ သို့")}
                </p>
              </div>
            </article>

            {/* Bride's Note (Right Page) */}
            <article className="group relative flex flex-col justify-between px-7 py-10 transition-colors hover:bg-[#FAF6EE]/40 sm:px-10 sm:py-12 md:pl-14">
              {/* Oversized Background Quote Mark */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 left-5 font-serif text-7xl leading-none text-[#C6A25A]/20 select-none md:left-10"
              >
                &ldquo;
              </span>

              <div className="relative z-10">
                <div className="mb-6 flex items-center justify-between text-[#9C7E4F]">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.28em]">
                    {t("BRIDE'S VOW", "သတို့သမီး၏ ရင်တွင်းစကား")}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C6A25A]/60 bg-[#FAF6EE]">
                    <Heart
                      size={14}
                      strokeWidth={1.5}
                      className="fill-[#9C7E4F]/15"
                    />
                  </span>
                </div>

                <p
                  className={`text-[#3E2E22]/90 ${
                    language === "my"
                      ? "font-myanmar text-xs leading-[1.95] sm:text-sm sm:leading-[2.05]"
                      : "font-serif italic text-sm leading-relaxed sm:text-base"
                  }`}
                >
                  {t(
                    "Loving you has been the easiest and sweetest chapter of my life. Thank you for being my best friend, my safe haven, and my forever home. I cannot wait to begin our eternity together.",
                    "ကိုယ့်ကို ချစ်ခွင့်ရခဲ့တာဟာ ညီမဘဝရဲ့ အလှပဆုံးနဲ့ အနူးညံ့ဆုံး အခန်းကဏ္ဍတစ်ခုပါပဲ။ အကောင်းဆုံး သူငယ်ချင်း၊ အနွေးထွေးဆုံး အိမ်ကလေး ဖြစ်ပေးခဲ့လို့ ကျေးဇူးတင်ပါတယ်။ ထာဝရခရီးလမ်းကို အတူတူ လျှောက်လှမ်းဖို့ ရင်ခုန်စွာ စောင့်မျှော်နေပါတယ်။"
                  )}
                </p>
              </div>

              <div className="relative z-10 mt-8 border-t border-dashed border-[#DFD2BA] pt-5">
                <p
                  style={{
                    fontFamily:
                      language === "en"
                        ? "'Pinyon Script', 'Monsieur La Doulaise', cursive"
                        : "inherit",
                  }}
                  className={`leading-none text-[#3E2E22] ${
                    language === "en"
                      ? "text-3xl sm:text-4xl"
                      : "font-myanmar text-base font-bold sm:text-lg"
                  }`}
                >
                  {t("Bride", "သတို့သမီး")}
                </p>
                <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.24em] text-[#9C7E4F]">
                  {t("To My Forever", "ထာဝရချစ်ရသူ သို့")}
                </p>
              </div>
            </article>
          </div>
        </motion.div>

        {/* Closing Signature Quote */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, delay: 0.2, ease: LUXURY_EASE }}
          className="mt-12 text-center"
        >
          <p className="font-serif italic text-base text-[#5C4D3C] sm:text-lg">
            {t(
              "“Two souls, one heart — forever begins together.”",
              "“နှလုံးသားနှစ်ခု ပေါင်းစည်းရာ ထာဝရအချစ်ခရီး”"
            )}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
