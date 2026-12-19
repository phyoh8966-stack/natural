"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Feather, Heart, Loader2, Send } from "lucide-react";
import { useLanguage } from "./LanguageContext";

interface Blessing {
  id: string | number;
  name: string;
  relation: string;
  relationMy: string;
  message: string;
  messageMy: string;
  tilt: number;
}

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

// အရင်ပွဲ Firebase / API ထဲ မရောက်အောင် localStorage key အသစ်သုံးထားပါသည်။
const BLESSINGS_STORAGE_KEY = "a_and_s_blessing_postcards_v1";

const initialBlessings: Blessing[] = [
  {
    id: "default-1",
    name: "U Kyaw Swar & Daw Khin Mar",
    relation: "Family Friends",
    relationMy: "မိသားစုမိတ်ဆွေ",
    message:
      "Wishing you both a lifetime filled with warmth, laughter, and endless love. May your home always be blessed.",
    messageMy:
      "ဇနီးမောင်နှံ အိုအောင်မင်းအောင် ပေါင်းသင်းရပြီး ပျော်ရွှင်ချမ်းမြေ့သော မိသားစုဘဝလေးကို ပိုင်ဆိုင်နိုင်ပါစေကြောင်း ဆုမွန်ကောင်းတောင်းအပ်ပါသည်။",
    tilt: -1.0,
  },
  {
    id: "default-2",
    name: "Best Friend",
    relation: "Bride's Best Friend",
    relationMy: "သတို့သမီး၏ သူငယ်ချင်း",
    message:
      "Seeing the two of you together is pure magic. Counting down the days until we celebrate your forever together!",
    messageMy:
      "နှစ်ယောက်အတူ ရှိနေတဲ့ပုံရိပ်လေးတွေက တကယ်ကို ကြည်နူးစရာပါပဲ။ အတူတူ ဂုဏ်ပြုပေးဖို့ ရင်ခုန်စွာ စောင့်မျှော်နေပါတယ်။",
    tilt: 1.0,
  },
  {
    id: "default-3",
    name: "Family & Colleagues",
    relation: "Groom's Team & Friends",
    relationMy: "သတို့သား၏ မိတ်ဆွေများ",
    message:
      "Congratulations on finding your forever person! Wishing you both boundless happiness on every new adventure ahead.",
    messageMy:
      "ဘဝလက်တွဲဖော်ကောင်းကို ရှာဖွေတွေ့ရှိသွားတဲ့အတွက် ဂုဏ်ယူပါတယ်။ ရှေ့ဆက်ရမယ့် ခရီးလမ်းတိုင်းမှာ ပျော်ရွှင်မှုတွေ အပြည့်အဝ ရရှိပါစေ။",
    tilt: -0.8,
  },
];

export function BlessingMessage() {
  const { language, t } = useLanguage();
  const [blessings, setBlessings] = useState<Blessing[]>(initialBlessings);
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [text, setText] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(BLESSINGS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Blessing[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setBlessings([...parsed, ...initialBlessings]);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleAddBlessing = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim() || isSending) return;

    setIsSending(true);
    const tilts = [-1.0, 1.0, -0.8, 0.9];
    const cleanName = name.trim();
    const cleanRelation = relation.trim();
    const cleanText = text.trim();

    const newEntry: Blessing = {
      id: `${Date.now()}`,
      name: cleanName,
      relation: cleanRelation || "Wedding Guest",
      relationMy: cleanRelation || "မင်္ဂလာဧည့်သည်တော်",
      message: cleanText,
      messageMy: cleanText,
      tilt: tilts[blessings.length % tilts.length],
    };

    try {
      const saved = localStorage.getItem(BLESSINGS_STORAGE_KEY);
      const existing = saved ? (JSON.parse(saved) as Blessing[]) : [];
      localStorage.setItem(
        BLESSINGS_STORAGE_KEY,
        JSON.stringify([newEntry, ...existing])
      );
    } catch {
      // ignore storage errors
    }

    setBlessings((prev) => [newEntry, ...prev]);
    setName("");
    setRelation("");
    setText("");
    setIsSending(false);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3200);
  };

  return (
    <section
      id="blessings"
      className="relative overflow-hidden border-t border-[#E5DCCB]/70 bg-[#FAF6EE] px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Subtle Ambient Gold Glow */}
      <div
        style={{
          background:
            "radial-gradient(circle at 50% 25%, rgba(198,162,90,0.14) 0%, rgba(250,246,238,0) 70%)",
        }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
          className="text-center"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.36em] text-[#9C7E4F]">
            {t("WORDS OF LOVE & BLESSING", "မေတ္တာပို့သ ဆုတောင်းစကားများ")}
          </p>

          <h2
            style={{
              fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
            }}
            className="mt-2 text-5xl font-normal leading-tight text-[#3E2E22] sm:text-6xl"
          >
            Blessing Messages
          </h2>

          <div className="mx-auto my-4 flex max-w-[180px] items-center justify-center gap-3">
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C6A25A]" />
            <Heart
              size={12}
              strokeWidth={1.5}
              className="fill-[#9C7E4F]/20 text-[#9C7E4F]"
            />
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C6A25A]" />
          </div>

          <p
            className={`mx-auto max-w-md text-[#5C4D3C] ${
              language === "my"
                ? "font-myanmar text-xs leading-relaxed sm:text-sm"
                : "font-serif italic text-sm leading-relaxed"
            }`}
          >
            {t(
              "Leave a heartfelt note for the couple as they step into their forever chapter.",
              "ထာဝရခရီးလမ်း စတင်မည့် ဇနီးမောင်နှံအတွက် အမှတ်တရ ဆုတောင်းစကားလေး ချန်ထားခဲ့ပေးပါ။"
            )}
          </p>
        </motion.div>

        {/* Minimalist Letter Writing Card */}
        <motion.form
          onSubmit={handleAddBlessing}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.1, ease: LUXURY_EASE }}
          className="mx-auto mt-10 max-w-3xl rounded-[24px] border border-[#C6A25A]/65 bg-[#FFFDF9] p-2 shadow-[0_18px_48px_rgba(62,46,34,0.08)] sm:p-2.5"
        >
          <div className="rounded-[18px] border border-[#E6DAC2] px-5 py-7 sm:px-9 sm:py-8">
            <div className="mb-6 flex items-center justify-between border-b border-[#EFE6D6] pb-3">
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9C7E4F]">
                {t("WRITE A BLESSING", "ဆုတောင်းစကား ရေးသားရန်")}
              </span>
              <Feather size={14} strokeWidth={1.5} className="text-[#9C7E4F]" />
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9C7E4F]">
                  {t("Your Name", "ပေးပို့သူအမည်")} *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t("e.g. U Aung Kyaw", "ဥပမာ - ဦးအောင်ကျော်")}
                  className="mt-1.5 w-full border-b border-[#D8C7A8] bg-transparent pb-2 text-sm text-[#3E2E22] outline-none transition placeholder:text-[#B0A18E] focus:border-[#3E2E22]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9C7E4F]">
                  {t("Relation", "တော်စပ်ပုံ")}{" "}
                  <span className="font-serif lowercase italic text-[#A39382]">
                    ({t("optional", "ထည့်လိုကထည့်ရန်")})
                  </span>
                </label>
                <input
                  type="text"
                  value={relation}
                  onChange={(e) => setRelation(e.target.value)}
                  placeholder={t(
                    "e.g. Friend / Colleague",
                    "ဥပမာ - သူငယ်ချင်း / မိတ်ဆွေ"
                  )}
                  className="mt-1.5 w-full border-b border-[#D8C7A8] bg-transparent pb-2 text-sm text-[#3E2E22] outline-none transition placeholder:text-[#B0A18E] focus:border-[#3E2E22]"
                />
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9C7E4F]">
                {t("Message", "ဆုတောင်းစကား")} *
              </label>
              <textarea
                rows={2}
                required
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={t(
                  "Write your warm wishes for A & S...",
                  "A & S တို့အတွက် ဆုတောင်းစကား ရေးသားပါ..."
                )}
                className="mt-1.5 w-full resize-none border-b border-[#D8C7A8] bg-transparent pb-2 text-sm text-[#3E2E22] outline-none transition placeholder:text-[#B0A18E] focus:border-[#3E2E22]"
              />
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
              {submitted ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3E2E22]">
                  <Heart
                    size={13}
                    className="fill-[#C6A25A]/30 text-[#9C7E4F]"
                  />
                  {t(
                    "Thank you! Your blessing has been added.",
                    "ကျေးဇူးတင်ပါသည် — ဆုတောင်းစကား ထည့်သွင်းပြီးပါပြီ။"
                  )}
                </span>
              ) : (
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#A39382]">
                  {blessings.length} {t("BLESSINGS", "ဆုတောင်းစာ")}
                </span>
              )}

              <motion.button
                type="submit"
                disabled={isSending}
                whileHover={{ scale: isSending ? 1 : 1.02 }}
                whileTap={{ scale: isSending ? 1 : 0.97 }}
                className="inline-flex items-center gap-2 rounded-full border border-[#C6A25A] bg-[#3E2E22] px-7 py-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#FAF6EE] shadow-[0_8px_22px_rgba(62,46,34,0.18)] transition hover:bg-[#2A1F16] disabled:opacity-70"
              >
                {isSending ? (
                  <>
                    <Loader2 size={13} className="animate-spin text-[#E5C675]" />
                    <span>{t("Sending...", "ပေးပို့နေသည်...")}</span>
                  </>
                ) : (
                  <>
                    <span>{t("SEND WISH", "ဆုတောင်းပို့မည်")}</span>
                    <Send size={12} className="text-[#E5C675]" />
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </motion.form>

        {/* Luxury Quote Note Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 md:gap-6">
          <AnimatePresence initial={false}>
            {blessings.map((item, idx) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, rotate: item.tilt, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{
                  rotate: 0,
                  y: -5,
                  transition: { duration: 0.25, ease: LUXURY_EASE },
                }}
                transition={{
                  duration: 0.7,
                  delay: (idx % 3) * 0.08,
                  ease: LUXURY_EASE,
                }}
                className="relative flex flex-col justify-between rounded-2xl border border-[#DFD2BA] bg-[#FFFDF9] p-6 shadow-[0_12px_30px_rgba(62,46,34,0.07)]"
              >
                {/* Top Minimal Gold Accent */}
                <div className="mb-4 flex items-center justify-between">
                  <span className="h-[1px] w-8 bg-[#C6A25A]/70" />
                  <Heart
                    size={12}
                    strokeWidth={1.4}
                    className="fill-[#C6A25A]/20 text-[#9C7E4F]"
                  />
                </div>

                <p
                  className={`flex-1 text-[#4A3F35] ${
                    language === "my"
                      ? "font-myanmar text-xs leading-[1.9] sm:text-[13px]"
                      : "font-serif italic text-sm leading-relaxed"
                  }`}
                >
                  &ldquo;{language === "en" ? item.message : item.messageMy}
                  &rdquo;
                </p>

                <div className="mt-5 border-t border-dashed border-[#E6DAC2] pt-3.5">
                  <p
                    style={{
                      fontFamily:
                        "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                    }}
                    className="text-2xl leading-none text-[#3E2E22]"
                  >
                    {item.name}
                  </p>
                  <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9C7E4F]">
                    {language === "en" ? item.relation : item.relationMy}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

