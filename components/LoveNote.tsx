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
      className="relative overflow-hidden bg-[#FAF6EE] px-4 pt-8 pb-28 sm:px-6 sm:pb-32"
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
            className="text-[10px] font-semibold uppercase tracking-[0.36em] text-[#8E6E35] sm:text-xs"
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
            className="mt-2 text-5xl font-normal leading-tight text-[#1E3B2F] sm:text-6xl"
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
            className="mx-auto my-5 flex max-w-[200px] items-center justify-center gap-3"
          >
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C6A25A]" />
            <span className="text-xs text-[#8E6E35]">❀</span>
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C6A25A]" />
          </motion.div>
        </div>

        {/* Two Vow / Love Note Cards */}
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {/* Groom's Note */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: LUXURY_EASE }}
            className="relative rounded-[28px] border border-[#C6A25A]/75 bg-[#FFFDF9]/95 p-3 shadow-[0_20px_50px_rgba(42,33,28,0.1)] backdrop-blur-md"
          >
            <div className="flex h-full flex-col justify-between rounded-[20px] border border-[#E5D7BE] px-6 py-8 sm:px-9 sm:py-10">
              <div>
                <div className="mb-6 flex items-center justify-between text-[#8E6E35]">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.28em]">
                    {t("GROOM'S VOW", "သတို့သား၏ ရင်တွင်းစကား")}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C6A25A]/60 bg-[#FAF6EE]">
                    <Feather size={14} strokeWidth={1.6} />
                  </span>
                </div>

                <p
                  className={`text-[#3B312B] ${
                    language === "my"
                      ? "font-myanmar text-xs leading-[1.95] sm:text-sm sm:leading-[2.05]"
                      : "font-serif italic text-sm leading-relaxed sm:text-base"
                  }`}
                >
                  {t(
                    "“From the very first day our paths crossed, you became my calm in every storm and my greatest joy. On January 3, 2027, I promise to stand beside you, cherish every ordinary moment, and love you endlessly for all the days of our lives.”",
                    "“စတင်ဆုံတွေ့ခဲ့တဲ့ နေ့ရက်ကစပြီး မင်းဟာ ကိုယ့်ဘဝရဲ့ အငြိမ်းချမ်းဆုံး နားခိုရာနဲ့ အကြီးမားဆုံး ပျော်ရွှင်မှု ဖြစ်ခဲ့ပါတယ်။ ၂၀၂၇ ခုနှစ်၊ ဇန်နဝါရီ ၃ ရက်နေ့ကစလို့ ဘဝတစ်လျှောက်လုံး မင်းဘေးမှာ အမြဲရပ်တည်ပြီး တန်ဖိုးထား ချစ်မြတ်နိုးသွားပါ့မယ်လို့ ကတိပြုပါတယ်။”"
                  )}
                </p>
              </div>

              <div className="mt-8 border-t border-[#E5D7BE] pt-5">
                <p
                  style={{
                    fontFamily:
                      language === "en"
                        ? "'Pinyon Script', 'Monsieur La Doulaise', cursive"
                        : "inherit",
                  }}
                  className={`leading-none text-[#1E3B2F] ${
                    language === "en"
                      ? "text-3xl sm:text-4xl"
                      : "font-myanmar text-base font-bold sm:text-lg"
                  }`}
                >
                  {t("Dithar", "ဒီသာ")}
                </p>
                <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.24em] text-[#8E6E35]">
                  {t("To Nay Nay", "နေနေ သို့")}
                </p>
              </div>
            </div>
          </motion.article>

          {/* Bride's Note */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.14, ease: LUXURY_EASE }}
            className="relative rounded-[28px] border border-[#C6A25A]/75 bg-[#FFFDF9]/95 p-3 shadow-[0_20px_50px_rgba(42,33,28,0.1)] backdrop-blur-md"
          >
            <div className="flex h-full flex-col justify-between rounded-[20px] border border-[#E5D7BE] px-6 py-8 sm:px-9 sm:py-10">
              <div>
                <div className="mb-6 flex items-center justify-between text-[#8E6E35]">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.28em]">
                    {t("BRIDE'S VOW", "သတို့သမီး၏ ရင်တွင်းစကား")}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C6A25A]/60 bg-[#FAF6EE]">
                    <Heart
                      size={14}
                      strokeWidth={1.6}
                      className="fill-[#8E6E35]/15"
                    />
                  </span>
                </div>

                <p
                  className={`text-[#3B312B] ${
                    language === "my"
                      ? "font-myanmar text-xs leading-[1.95] sm:text-sm sm:leading-[2.05]"
                      : "font-serif italic text-sm leading-relaxed sm:text-base"
                  }`}
                >
                  {t(
                    "“Loving you has been the easiest and sweetest chapter of my life. Thank you for being my best friend, my safe haven, and my forever home. I cannot wait to begin our eternity together.”",
                    "“ကိုယ့်ကို ချစ်ခွင့်ရခဲ့တာဟာ ညီမဘဝရဲ့ အလှပဆုံးနဲ့ အနူးညံ့ဆုံး အခန်းကဏ္ဍတစ်ခုပါပဲ။ အကောင်းဆုံး သူငယ်ချင်း၊ အနွေးထွေးဆုံး အိမ်ကလေး ဖြစ်ပေးခဲ့လို့ ကျေးဇူးတင်ပါတယ်။ ထာဝရခရီးလမ်းကို အတူတူ လျှောက်လှမ်းဖို့ ရင်ခုန်စွာ စောင့်မျှော်နေပါတယ်။”"
                  )}
                </p>
              </div>

              <div className="mt-8 border-t border-[#E5D7BE] pt-5">
                <p
                  style={{
                    fontFamily:
                      language === "en"
                        ? "'Pinyon Script', 'Monsieur La Doulaise', cursive"
                        : "inherit",
                  }}
                  className={`leading-none text-[#1E3B2F] ${
                    language === "en"
                      ? "text-3xl sm:text-4xl"
                      : "font-myanmar text-base font-bold sm:text-lg"
                  }`}
                >
                  {t("Nay Nay", "နေနေ")}
                </p>
                <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.24em] text-[#8E6E35]">
                  {t("To Dithar", "ဒီသာ သို့")}
                </p>
              </div>
            </div>
          </motion.article>
        </div>

        {/* Closing Signature Quote */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, delay: 0.25, ease: LUXURY_EASE }}
          className="mt-14 text-center"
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