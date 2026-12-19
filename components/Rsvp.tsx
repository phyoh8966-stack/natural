"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  Check,
  Clock,
  Heart,
  Loader2,
  MapPin,
  Minus,
  Plus,
  Send,
} from "lucide-react";
import { useLanguage } from "./LanguageContext";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

// 🔽 Google Sheet အသစ်ဆောက်ပြီးမှ Web App URL အသစ်ကို ဤနေရာတွင် ထည့်ပါ
const GOOGLE_SCRIPT_URL = "YOUR_GOOGLE_APPS_SCRIPT_URL_HERE";
const WISHES_STORAGE_KEY = "wedding_rsvp_blessing_messages_v1";

interface BlessingWish {
  id: string;
  name: string;
  message: string;
  createdAt: string;
}

export function Rsvp() {
  const { language, t } = useLanguage();
  const [guestName, setGuestName] = useState("");
  const [attendance, setAttendance] = useState<"yes" | "no">("yes");
  const [guestCount, setGuestCount] = useState(1);
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [wishes, setWishes] = useState<BlessingWish[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(WISHES_STORAGE_KEY);
      if (saved) setWishes(JSON.parse(saved));
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || isSubmitting) return;

    setIsSubmitting(true);

    try {
      if (
        GOOGLE_SCRIPT_URL &&
        !GOOGLE_SCRIPT_URL.includes("YOUR_GOOGLE_APPS_SCRIPT")
      ) {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            guestName: guestName.trim(),
            attendance,
            guestCount: attendance === "yes" ? guestCount : 0,
            phone: phone.trim(),
            message: message.trim(),
          }),
        });
      }

      if (message.trim()) {
        const newWish: BlessingWish = {
          id: `${Date.now()}`,
          name: guestName.trim(),
          message: message.trim(),
          createdAt: new Date().toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
        };
        const updated = [newWish, ...wishes];
        setWishes(updated);
        try {
          localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // ignore storage errors
        }
      }

      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setGuestName("");
    setAttendance("yes");
    setGuestCount(1);
    setPhone("");
    setMessage("");
    setSubmitted(false);
  };

  return (
    <section
      id="rsvp"
      className="relative overflow-hidden bg-[#FAF6EE] px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Subtle Ambient Gold Glow */}
      <div
        style={{
          background:
            "radial-gradient(circle at 50% 40%, rgba(198,162,90,0.14) 0%, rgba(250,246,238,0) 70%)",
        }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Outer Double-Border Editorial Frame */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: LUXURY_EASE }}
          className="rounded-[28px] border border-[#C6A25A]/70 bg-[#FFFDF9] p-2 shadow-[0_24px_65px_rgba(62,46,34,0.09)] sm:p-3"
        >
          <div className="grid grid-cols-1 overflow-hidden rounded-[22px] border border-[#E6DAC2] md:grid-cols-12">
            {/* =========================================================
                LEFT PANEL: LUXURY INVITATION DETAILS (ESPRESSO / CREAM)
               ========================================================= */}
            <div className="relative flex flex-col items-center justify-between bg-[#3E2E22] px-7 py-12 text-center text-[#FAF6EE] sm:px-10 md:col-span-5 md:py-14">
              {/* Decorative Corner Border */}
              <div className="pointer-events-none absolute inset-3 rounded-[16px] border border-[#C6A25A]/35" />

              <div className="relative z-10">
                {/* Monogram Wax Seal */}
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#C6A25A] bg-[#FAF6EE]/10 backdrop-blur-sm">
                  <span
                    style={{
                      fontFamily:
                        "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                    }}
                    className="text-3xl leading-none text-[#E5C675]"
                  >
                    A&amp;S
                  </span>
                </div>

                <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.34em] text-[#D9BE82]">
                  {t("KINDLY RESPOND", "ကျေးဇူးပြု၍ အကြောင်းပြန်ပေးပါရန်")}
                </p>

                <h2
                  style={{
                    fontFamily:
                      "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                  }}
                  className="mt-2 text-5xl font-normal leading-tight text-[#FAF6EE]"
                >
                  RSVP
                </h2>

                <div className="mx-auto my-5 flex w-28 items-center justify-center gap-2.5">
                  <span className="h-[1px] flex-1 bg-[#C6A25A]/50" />
                  <Heart
                    size={11}
                    className="fill-[#E5C675]/30 text-[#E5C675]"
                  />
                  <span className="h-[1px] flex-1 bg-[#C6A25A]/50" />
                </div>

                <p
                  className={`mx-auto max-w-xs text-[#E8DFCE]/90 ${
                    language === "my"
                      ? "font-myanmar text-xs leading-relaxed"
                      : "font-serif italic text-sm leading-relaxed"
                  }`}
                >
                  {t(
                    "Your presence is the greatest gift we could ask for as we begin our forever.",
                    "ကျွန်တော်တို့၏ ထာဝရခရီးလမ်းအစမှာ လူကြီးမင်းတို့၏ ကြွရောက်ချီးမြှင့်မှုသည် အကောင်းဆုံး လက်ဆောင်ဖြစ်ပါသည်။"
                  )}
                </p>
              </div>

              {/* Event Info Strip */}
              <div className="relative z-10 mt-10 w-full space-y-3 border-t border-[#C6A25A]/30 pt-6 text-left text-xs text-[#F2E9DA]">
                <div className="flex items-center gap-3">
                  <Calendar size={14} className="shrink-0 text-[#E5C675]" />
                  <span className="tracking-wider">SUNDAY, 03 JANUARY 2027</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock size={14} className="shrink-0 text-[#E5C675]" />
                  <span className="tracking-wider">6:00 PM ONWARDS</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={14} className="shrink-0 text-[#E5C675]" />
                  <span className="tracking-wider">
                    {t("YANGON, MYANMAR", "ရန်ကုန်မြို့")}
                  </span>
                </div>
              </div>
            </div>

            {/* =========================================================
                RIGHT PANEL: MINIMALIST EDITORIAL RSVP FORM
               ========================================================= */}
            <div className="bg-[#FFFDF9] px-6 py-10 sm:px-10 sm:py-12 md:col-span-7 md:px-12 md:py-14">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="rsvp-success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.45, ease: LUXURY_EASE }}
                    className="flex h-full flex-col items-center justify-center py-8 text-center"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#C6A25A] bg-[#3E2E22] text-[#E5C675] shadow-md">
                      <Check size={24} strokeWidth={2} />
                    </div>

                    <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#9C7E4F]">
                      {t("INVITATION CONFIRMED", "တုံ့ပြန်မှု အတည်ပြုပြီး")}
                    </p>

                    <h3
                      style={{
                        fontFamily:
                          "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                      }}
                      className="mt-1 text-4xl text-[#3E2E22] sm:text-5xl"
                    >
                      {guestName}
                    </h3>

                    <p
                      className={`mt-3 max-w-sm text-[#5C4D3C] ${
                        language === "my"
                          ? "font-myanmar text-xs leading-relaxed sm:text-sm"
                          : "font-serif italic text-sm leading-relaxed"
                      }`}
                    >
                      {attendance === "yes"
                        ? t(
                            `We have happily reserved ${guestCount} ${
                              guestCount === 1 ? "seat" : "seats"
                            } for you. See you soon!`,
                            `ဧည့်သည် (${guestCount}) ဦးစာ မှတ်သားပြီးပါပြီ။ မင်္ဂလာပွဲမှာ တွေ့ကြပါမယ်။`
                          )
                        : t(
                            "Thank you for letting us know. We will miss you on our special day.",
                            "အကြောင်းပြန်ပေးသည့်အတွက် ကျေးဇူးတင်ပါသည်။"
                          )}
                    </p>

                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-7 rounded-full border border-[#C6A25A] px-6 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#3E2E22] transition hover:bg-[#FAF6EE]"
                    >
                      {t("Send Another Response", "နောက်တစ်ဦး ထပ်ဖြည့်မည်")}
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="rsvp-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    {/* Guest Name (Underline style) */}
                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9C7E4F]">
                        {t("Guest Name", "ဧည့်သည်တော်အမည်")} *
                      </label>
                      <input
                        type="text"
                        required
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder={t(
                          "Enter your full name",
                          "သင့်အမည် ရေးထည့်ပါ"
                        )}
                        className="mt-1.5 w-full border-b border-[#D8C7A8] bg-transparent pb-2.5 text-sm text-[#3E2E22] outline-none transition placeholder:text-[#B0A18E] focus:border-[#3E2E22]"
                      />
                    </div>

                    {/* Attendance Toggle Pills */}
                    <div>
                      <label className="mb-2.5 block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9C7E4F]">
                        {t("Will you attend?", "တက်ရောက်နိုင်ပါသလား")} *
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setAttendance("yes")}
                          className={`rounded-full border px-4 py-2.5 text-xs font-medium transition ${
                            attendance === "yes"
                              ? "border-[#3E2E22] bg-[#3E2E22] text-[#FAF6EE] shadow-[0_6px_16px_rgba(62,46,34,0.16)]"
                              : "border-[#D8C7A8] bg-[#FAF6EE]/50 text-[#5C4D3C] hover:border-[#9C7E4F]"
                          }`}
                        >
                          {t("Joyfully Accept", "တက်ရောက်ပါမည်")}
                        </button>
                        <button
                          type="button"
                          onClick={() => setAttendance("no")}
                          className={`rounded-full border px-4 py-2.5 text-xs font-medium transition ${
                            attendance === "no"
                              ? "border-[#3E2E22] bg-[#3E2E22] text-[#FAF6EE] shadow-[0_6px_16px_rgba(62,46,34,0.16)]"
                              : "border-[#D8C7A8] bg-[#FAF6EE]/50 text-[#5C4D3C] hover:border-[#9C7E4F]"
                          }`}
                        >
                          {t("Regretfully Decline", "မတက်ရောက်နိုင်ပါ")}
                        </button>
                      </div>
                    </div>

                    {/* Guest Count & Phone in 2-col row on larger screens */}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      {attendance === "yes" && (
                        <div>
                          <label className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9C7E4F]">
                            {t("Guests", "တက်ရောက်မည့်ဦးရေ")} *
                          </label>
                          <div className="mt-1.5 flex items-center justify-between border-b border-[#D8C7A8] pb-2">
                            <button
                              type="button"
                              onClick={() =>
                                setGuestCount((prev) => Math.max(1, prev - 1))
                              }
                              disabled={guestCount <= 1}
                              aria-label="Decrease guests"
                              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D8C7A8] text-[#3E2E22] transition hover:border-[#3E2E22] disabled:opacity-40"
                            >
                              <Minus size={13} />
                            </button>
                            <span className="font-serif text-sm font-medium text-[#3E2E22]">
                              {language === "en"
                                ? `${guestCount} ${
                                    guestCount === 1 ? "Guest" : "Guests"
                                  }`
                                : `${guestCount} ဦး`}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setGuestCount((prev) => Math.min(10, prev + 1))
                              }
                              disabled={guestCount >= 10}
                              aria-label="Increase guests"
                              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D8C7A8] text-[#3E2E22] transition hover:border-[#3E2E22] disabled:opacity-40"
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                        </div>
                      )}

                      <div className={attendance === "no" ? "sm:col-span-2" : ""}>
                        <label className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9C7E4F]">
                          {t("Phone / Viber", "ဖုန်း / Viber")}{" "}
                          <span className="font-serif lowercase italic text-[#A39382]">
                            ({t("optional", "ထည့်လိုကထည့်ရန်")})
                          </span>
                        </label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="09..."
                          className="mt-1.5 w-full border-b border-[#D8C7A8] bg-transparent pb-2.5 text-sm text-[#3E2E22] outline-none transition placeholder:text-[#B0A18E] focus:border-[#3E2E22]"
                        />
                      </div>
                    </div>

                    {/* Wishes / Note */}
                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9C7E4F]">
                        {t("Warm Wishes", "ဆုတောင်းစကား")}{" "}
                        <span className="font-serif lowercase italic text-[#A39382]">
                          ({t("optional", "ထည့်လိုကထည့်ရန်")})
                        </span>
                      </label>
                      <textarea
                        rows={2}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={t(
                          "Leave a note for the couple...",
                          "ချစ်ခင်ရတဲ့ စုံတွဲလေးအတွက် ဆုတောင်းစကား ရေးသားပါ..."
                        )}
                        className="mt-1.5 w-full resize-none border-b border-[#D8C7A8] bg-transparent pb-2 text-sm text-[#3E2E22] outline-none transition placeholder:text-[#B0A18E] focus:border-[#3E2E22]"
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        whileHover={{ scale: isSubmitting ? 1 : 1.01 }}
                        whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                        className="flex w-full items-center justify-center gap-2 rounded-full border border-[#C6A25A] bg-[#3E2E22] py-3.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#FAF6EE] shadow-[0_12px_28px_rgba(62,46,34,0.18)] transition hover:bg-[#2C2017] disabled:opacity-70"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2
                              size={14}
                              className="animate-spin text-[#E5C675]"
                            />
                            <span>{t("SENDING...", "ပေးပို့နေပါသည်...")}</span>
                          </>
                        ) : (
                          <>
                            <span>{t("CONFIRM RSVP", "အတည်ပြုပေးပို့မည်")}</span>
                            <Send size={13} className="text-[#E5C675]" />
                          </>
                        )}
                      </motion.button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* On-page Wishes Preview (if any submitted locally) */}
        {wishes.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {wishes.map((wish) => (
              <div
                key={wish.id}
                className="rounded-2xl border border-[#DFD2BA] bg-[#FFFDF9]/90 px-5 py-4 shadow-[0_6px_18px_rgba(62,46,34,0.05)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif text-sm font-semibold text-[#3E2E22]">
                    {wish.name}
                  </span>
                  <span className="text-[10px] text-[#9C7E4F]">
                    {wish.createdAt}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5C4D3C]">
                  “{wish.message}”
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
