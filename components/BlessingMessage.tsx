"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Feather, Loader2, Mail, Send, Sparkles } from "lucide-react";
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

const BLESSINGS_ENDPOINT = "/api/blessings";

const initialBlessings: Blessing[] = [
  {
    id: "default-1",
    name: "U Kyaw Swar & Daw Khin Mar",
    relation: "Family Friends",
    relationMy: "မိသားစုမိတ်ဆွေ",
    message:
      "Wishing Dithar Kyaw and Dr. Nay Yi Yi Htoo a lifetime filled with warmth, laughter, and endless love. May your home always be blessed.",
    messageMy:
      "မောင်ဒီသာကျော် နှင့် ဒေါက်တာနေရီရီထူး တို့ ဇနီးမောင်နှံ အိုအောင်မင်းအောင် ပေါင်းသင်းရပြီး ပျော်ရွှင်ချမ်းမြေ့သော မိသားစုဘဝလေးကို ပိုင်ဆိုင်နိုင်ပါစေကြောင်း ဆုမွန်ကောင်းတောင်းအပ်ပါသည်။",
    tilt: -1.4,
  },
  {
    id: "default-2",
    name: "Dr. Aye Chan Moe",
    relation: "Bride's Best Friend",
    relationMy: "သတို့သမီး၏ သူငယ်ချင်း",
    message:
      "Seeing the two of you together is pure magic. Counting down the days until we celebrate your forever at Lotte Hotel Yangon!",
    messageMy:
      "နှစ်ယောက်အတူ ရှိနေတဲ့ပုံရိပ်လေးတွေက တကယ်ကို ကြည်နူးစရာပါပဲ။ Lotte Hotel Yangon မှာ အတူတူ ဂုဏ်ပြုပေးဖို့ ရင်ခုန်စွာ စောင့်မျှော်နေပါတယ်။",
    tilt: 1.2,
  },
  {
    id: "default-3",
    name: "DTK Family & Colleagues",
    relation: "Groom's Team & Friends",
    relationMy: "သတို့သား၏ မိတ်ဆွေများ",
    message:
      "Congratulations on finding your forever person! Wishing you both boundless happiness on every new adventure ahead.",
    messageMy:
      "ဘဝလက်တွဲဖော်ကောင်းကို ရှာဖွေတွေ့ရှိသွားတဲ့အတွက် ဂုဏ်ယူပါတယ်။ ရှေ့ဆက်ရမယ့် ခရီးလမ်းတိုင်းမှာ ပျော်ရွှင်မှုတွေ အပြည့်အဝ ရရှိပါစေ။",
    tilt: -1.0,
  },
];

function PostageStampAndMark() {
  return (
    <div
      aria-hidden="true"
      className="relative flex shrink-0 origin-top-right scale-75 items-center select-none sm:scale-100"
    >
      <div className="relative -mr-3 flex h-11 w-11 -rotate-12 flex-col items-center justify-center rounded-full border border-dashed border-[#8E6E35]/65 text-center opacity-75">
        <span className="text-[6px] font-bold uppercase tracking-[0.16em] text-[#8E6E35]">
          YANGON
        </span>
        <span className="my-0.5 h-[1px] w-7 bg-[#8E6E35]/50" />
        <span className="font-mono text-[6px] font-semibold text-[#1E3B2F]">
          03.01.27
        </span>
      </div>

      <div className="relative z-10 flex h-12 w-10 flex-col items-center justify-between border border-dashed border-[#C6A25A] bg-[#1E3B2F] p-1 text-center shadow-2xs">
        <span className="text-[5.5px] font-semibold uppercase tracking-[0.18em] text-[#E5C675]">
          GRAND TOUR
        </span>
        <span
          style={{
            fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
          }}
          className="text-base leading-none text-[#FAF6EE]"
        >
          D&amp;N
        </span>
        <span className="font-mono text-[5.5px] tracking-widest text-[#E5C675]/90">
          2027
        </span>
      </div>
    </div>
  );
}

export function BlessingMessage() {
  const { language, t } = useLanguage();
  const [blessings, setBlessings] = useState<Blessing[]>(initialBlessings);
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [text, setText] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // စာမျက်နှာဖွင့်လိုက်သည်နှင့် Firebase ထဲမှ ဆုတောင်းစာများ ချက်ချင်း ဆွဲထုတ်ပြမည်
  useEffect(() => {
    let cancelled = false;
    const tilts = [-1.4, 1.2, -1.0, 1.3];

    fetch(BLESSINGS_ENDPOINT)
      .then((res) => res.json())
      .then((data) => {
        if (cancelled || !data || typeof data !== "object") return;

        const entries = Object.entries(data)
          .map(([key, val]: [string, unknown], idx) => {
            const item = val as {
              name?: string;
              relation?: string;
              message?: string;
              createdAt?: number;
            };
            if (!item?.name || !item?.message) return null;
            return {
              id: key,
              name: item.name,
              relation: item.relation || "Wedding Guest",
              relationMy: item.relation || "မင်္ဂလာဧည့်သည်တော်",
              message: item.message,
              messageMy: item.message,
              tilt: tilts[idx % tilts.length],
              createdAt: item.createdAt || 0,
            };
          })
          .filter((entry): entry is NonNullable<typeof entry> => entry !== null)
          .sort((a, b) => b.createdAt - a.createdAt);

        if (entries.length > 0) {
          setBlessings([...entries, ...initialBlessings]);
        }
      })
      .catch(() => {
        // Network error ဖြစ်ပါက မူလ ၃ ကတ်ကို ဆက်ပြထားမည်
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleAddBlessing = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim() || isSending) return;

    setIsSending(true);
    const tilts = [-1.4, 1.2, -1.0, 1.3];
    const cleanName = name.trim();
    const cleanRelation = relation.trim();
    const cleanText = text.trim();
    const now = Date.now();

    let savedId: string | number = now;

    try {
      const res = await fetch(BLESSINGS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          relation: cleanRelation || "Wedding Guest",
          message: cleanText,
          createdAt: now,
        }),
      });
      const result = await res.json();
      if (result?.name) {
        savedId = result.name;
      }
    } catch {
      // Fallback to local state if offline
    } finally {
      const newEntry: Blessing = {
        id: savedId,
        name: cleanName,
        relation: cleanRelation || "Wedding Guest",
        relationMy: cleanRelation || "မင်္ဂလာဧည့်သည်တော်",
        message: cleanText,
        messageMy: cleanText,
        tilt: tilts[blessings.length % tilts.length],
      };

      setBlessings((prev) => [newEntry, ...prev]);
      setName("");
      setRelation("");
      setText("");
      setIsSending(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3200);
    }
  };

  return (
    <section
      id="blessings"
      className="relative overflow-hidden border-t border-[#E5DCCB]/70 bg-[#FAF6EE] px-3 pt-14 pb-28 sm:px-6 sm:pb-32"
    >
      <div
        style={{
          background:
            "radial-gradient(circle at 50% 30%, rgba(198,162,90,0.14) 0%, rgba(250,246,238,0) 70%)",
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
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C6A25A]/70 bg-[#FFFDF9] px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#1E3B2F] shadow-2xs">
            <Mail size={12} className="text-[#8E6E35]" />
            <span>
              {t("GRAND TOUR · POSTCARDS OF LOVE", "မေတ္တာပို့သ ဆုတောင်းပို့စကတ်များ")}
            </span>
          </div>

          <h2
            style={{
              fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
            }}
            className="mt-3 text-5xl font-normal leading-tight text-[#1E3B2F] sm:text-6xl"
          >
            Blessing Postcards
          </h2>

          {language === "my" && (
            <p className="font-myanmar mt-1 text-sm font-semibold text-[#5C4D3C]">
              မင်္ဂလာဆုတောင်း မေတ္တာပို့စကတ်များ
            </p>
          )}

          <div className="mx-auto my-5 flex max-w-[200px] items-center justify-center gap-3">
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C6A25A]" />
            <span className="text-xs text-[#8E6E35]">✦</span>
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C6A25A]" />
          </div>

          <p className="mx-auto max-w-xl font-serif italic text-xs leading-relaxed text-[#5C4D3C] sm:text-sm">
            {t(
              "Send a vintage postcard filled with your warmest wishes as we embark on our forever journey.",
              "ထာဝရခရီးလမ်း စတင်မည့် ဇနီးမောင်နှံအတွက် အမှတ်တရ ဆုတောင်းပို့စကတ်လေး ပေးပို့ပေးခဲ့ပါ။"
            )}
          </p>
        </motion.div>

        {/* Postcard Input Form */}
        <motion.form
          onSubmit={handleAddBlessing}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.1, ease: LUXURY_EASE }}
          className="relative mx-auto mt-10 max-w-2xl overflow-hidden rounded-[22px] border border-[#C6A25A]/80 bg-[#FFFDF9] shadow-[0_20px_50px_rgba(30,59,47,0.1)]"
        >
          <div
            style={{
              backgroundImage:
                "repeating-linear-gradient(-45deg, #1E3B2F 0px, #1E3B2F 10px, #FAF6EE 10px, #FAF6EE 16px, #C6A25A 16px, #C6A25A 26px, #FAF6EE 26px, #FAF6EE 32px)",
            }}
            className="h-1.5 w-full opacity-85"
          />

          <div className="px-5 py-6 sm:px-8 sm:py-7">
            <div className="mb-4 flex items-center justify-between text-[#8E6E35]">
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em]">
                {t("WRITE A POSTCARD", "ဆုတောင်းပို့စကတ် ရေးသားရန်")}
              </span>
              <Feather size={14} strokeWidth={1.6} />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6E6054]">
                  {t("From (Your Name) *", "ပေးပို့သူအမည် *")}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t("e.g. U Aung Kyaw", "ဥပမာ - ဦးအောင်ကျော်")}
                  className="w-full rounded-xl border border-[#DFD4C0] bg-[#FAF6EE]/60 px-4 py-2.5 text-sm text-[#2A211C] outline-none transition focus:border-[#C6A25A] focus:bg-white"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6E6054]">
                  {t("Relation (Optional)", "တော်စပ်ပုံ (ထည့်လိုကထည့်ရန်)")}
                </label>
                <input
                  type="text"
                  value={relation}
                  onChange={(e) => setRelation(e.target.value)}
                  placeholder={t(
                    "e.g. Friend / Colleague",
                    "ဥပမာ - သူငယ်ချင်း / မိတ်ဆွေ"
                  )}
                  className="w-full rounded-xl border border-[#DFD4C0] bg-[#FAF6EE]/60 px-4 py-2.5 text-sm text-[#2A211C] outline-none transition focus:border-[#C6A25A] focus:bg-white"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6E6054]">
                {t("Your Blessing Message *", "ဆုတောင်းစကား *")}
              </label>
              <textarea
                rows={3}
                required
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={t(
                  "Write your warm wishes for Dithar Kyaw & Dr. Nay Yi Yi Htoo...",
                  "မောင်ဒီသာကျော် နှင့် ဒေါက်တာနေရီရီထူး တို့အတွက် ဆုတောင်းစကား ရေးသားပါ..."
                )}
                className="w-full rounded-xl border border-[#DFD4C0] bg-[#FAF6EE]/60 px-4 py-2.5 text-sm text-[#2A211C] outline-none transition focus:border-[#C6A25A] focus:bg-white"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              {submitted ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3B2F]">
                  <Sparkles size={14} className="text-[#C6A25A]" />
                  {t(
                    "Postcard delivered! Thank you for your wishes.",
                    "ကျေးဇူးတင်ပါသည် — သင့်ဆုတောင်းပို့စကတ်ကို ထည့်သွင်းပြီးပါပြီ။"
                  )}
                </span>
              ) : (
                <span className="font-mono text-[10px] tracking-widest text-[#8A7B6D]">
                  POSTMARK · YANGON 03.01.2027
                </span>
              )}

              <button
                type="submit"
                disabled={isSending}
                className="inline-flex items-center gap-2 rounded-full border border-[#C6A25A] bg-[#1E3B2F] px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FAF6EE] shadow-[0_8px_22px_rgba(30,59,47,0.2)] transition hover:bg-[#152B22] disabled:opacity-70"
              >
                {isSending ? (
                  <>
                    <Loader2 size={13} className="animate-spin text-[#E5C675]" />
                    {t("Sending...", "ပေးပို့နေသည်...")}
                  </>
                ) : (
                  <>
                    <Send size={13} className="text-[#E5C675]" />
                    {t("Send Postcard", "ပို့စကတ်ပို့မည်")}
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.form>

        {/* VINTAGE GRAND TOUR POSTCARDS GRID (ဖုန်းတွင် 2 ကတ်ချင်း ယှဉ်တွဲပေါ်မည်) */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-5 md:grid-cols-3 md:gap-6">
          <AnimatePresence initial={false}>
            {blessings.map((item, idx) => (
              <motion.article
                key={item.id}
                layout
                initial={{
                  opacity: 0,
                  y: 24,
                  rotate: item.tilt * 1.4,
                  scale: 0.95,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  rotate: item.tilt,
                  scale: 1,
                }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{
                  rotate: 0,
                  y: -6,
                  scale: 1.02,
                  transition: { duration: 0.3, ease: LUXURY_EASE },
                }}
                transition={{
                  duration: 0.75,
                  delay: (idx % 3) * 0.08,
                  ease: LUXURY_EASE,
                }}
                className="relative flex flex-col justify-between overflow-hidden rounded-[10px] border border-[#DDD0B8] bg-[#FFFDF9] shadow-[0_12px_28px_rgba(42,33,28,0.1)] sm:shadow-[0_16px_38px_rgba(42,33,28,0.1)]"
              >
                <div
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(-45deg, #1E3B2F 0px, #1E3B2F 8px, #FAF6EE 8px, #FAF6EE 13px, #C6A25A 13px, #C6A25A 21px, #FAF6EE 21px, #FAF6EE 26px)",
                  }}
                  className="h-1 w-full opacity-80"
                />

                <div className="flex flex-1 flex-col justify-between p-3 sm:p-5 md:p-6">
                  <div className="mb-2.5 flex items-start justify-between gap-1 border-b border-[#EFE6D6] pb-2 sm:mb-4 sm:gap-2 sm:pb-3.5">
                    <div className="min-w-0 pt-0.5 sm:pt-1">
                      <p className="text-[7px] font-bold uppercase tracking-[0.2em] text-[#1E3B2F] sm:text-[9px] sm:tracking-[0.28em]">
                        POST CARD
                      </p>
                      <p className="mt-0.5 truncate font-mono text-[6px] tracking-wider text-[#8E6E35] sm:text-[8px] sm:tracking-widest">
                        AIR MAIL
                      </p>
                    </div>

                    <PostageStampAndMark />
                  </div>

                  <p
                    className={`flex-1 text-[#3B312B] ${
                      language === "my"
                        ? "font-myanmar text-[10px] leading-[1.7] sm:text-xs sm:leading-[1.9] md:text-[13px]"
                        : "font-serif italic text-[11px] leading-relaxed sm:text-sm"
                    }`}
                  >
                    &ldquo;{language === "en" ? item.message : item.messageMy}
                    &rdquo;
                  </p>

                  <div className="mt-3 border-t border-dashed border-[#DFD2BA] pt-2.5 sm:mt-5 sm:pt-3.5">
                    <span className="block text-[6.5px] font-semibold uppercase tracking-[0.2em] text-[#8E6E35] sm:text-[8px] sm:tracking-[0.24em]">
                      {t("WITH LOVE FROM", "မေတ္တာဖြင့်")}
                    </span>
                    <p
                      style={{
                        fontFamily:
                          "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                      }}
                      className="mt-0.5 truncate text-lg leading-none text-[#1E3B2F] sm:text-xl md:text-2xl"
                    >
                      {item.name}
                    </p>
                    <p className="mt-0.5 truncate text-[8px] uppercase tracking-[0.1em] text-[#6E5A47] sm:mt-1 sm:text-[10px] sm:tracking-[0.14em]">
                      {language === "en" ? item.relation : item.relationMy}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}