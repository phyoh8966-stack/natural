"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarCheck,
  Check,
  KeyRound,
  Loader2,
  MapPin,
  MessageSquare,
  Minus,
  Phone,
  Plus,
  Send,
  Sparkles,
  User,
  Users,
} from "lucide-react";
import { useLanguage } from "./LanguageContext";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

// 🔽 ကိုယ့် Google Apps Script Web App URL ကို ဤနေရာတွင် ထည့်ပါ
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx4J2dKFRlg2TbkVfx4lCnKiumQglo7oHjw3PsZNMn3dwTFVK7C4gjvS7jExgLtsFfM-A/exec";


function TopBotanicalCrest() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto -mt-12 mb-4 flex items-center justify-center sm:-mt-14"
    >
      <svg
        viewBox="0 0 110 64"
        className="-mr-4 h-14 w-24 text-[#1E3B2F] sm:h-16 sm:w-28"
        fill="none"
      >
        <path
          d="M104 34 C78 16, 44 16, 14 44"
          stroke="#C6A25A"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <ellipse
          cx="72"
          cy="20"
          rx="10"
          ry="4.5"
          transform="rotate(-18 72 20)"
          fill="#1E3B2F"
          fillOpacity="0.88"
        />
        <ellipse
          cx="52"
          cy="24"
          rx="9.5"
          ry="4"
          transform="rotate(-28 52 24)"
          fill="#2D5242"
          fillOpacity="0.85"
        />
        <ellipse
          cx="34"
          cy="34"
          rx="8.5"
          ry="3.8"
          transform="rotate(-38 34 34)"
          fill="#1E3B2F"
          fillOpacity="0.8"
        />
        <ellipse
          cx="62"
          cy="33"
          rx="8"
          ry="3.5"
          transform="rotate(20 62 33)"
          fill="#C6A25A"
          fillOpacity="0.7"
        />
        <circle cx="84" cy="24" r="3" fill="#E5C675" />
        <circle cx="44" cy="38" r="2.4" fill="#E5C675" />
      </svg>

      <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#C6A25A] bg-[#FFFDF9] shadow-[0_10px_28px_rgba(30,59,47,0.14)] sm:h-22 sm:w-22">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-dashed border-[#C6A25A]/75 bg-[#FAF6EE]">
          <span
            style={{
              fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
            }}
            className="text-3xl leading-none text-[#1E3B2F]"
          >
            D&amp;N
          </span>
        </div>
      </div>

      <svg
        viewBox="0 0 110 64"
        className="-ml-4 h-14 w-24 -scale-x-100 text-[#1E3B2F] sm:h-16 sm:w-28"
        fill="none"
      >
        <path
          d="M104 34 C78 16, 44 16, 14 44"
          stroke="#C6A25A"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <ellipse
          cx="72"
          cy="20"
          rx="10"
          ry="4.5"
          transform="rotate(-18 72 20)"
          fill="#1E3B2F"
          fillOpacity="0.88"
        />
        <ellipse
          cx="52"
          cy="24"
          rx="9.5"
          ry="4"
          transform="rotate(-28 52 24)"
          fill="#2D5242"
          fillOpacity="0.85"
        />
        <ellipse
          cx="34"
          cy="34"
          rx="8.5"
          ry="3.8"
          transform="rotate(-38 34 34)"
          fill="#1E3B2F"
          fillOpacity="0.8"
        />
        <ellipse
          cx="62"
          cy="33"
          rx="8"
          ry="3.5"
          transform="rotate(20 62 33)"
          fill="#C6A25A"
          fillOpacity="0.7"
        />
        <circle cx="84" cy="24" r="3" fill="#E5C675" />
        <circle cx="44" cy="38" r="2.4" fill="#E5C675" />
      </svg>
    </div>
  );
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
          headers: {
            "Content-Type": "text/plain;charset=utf-8",
          },
          body: JSON.stringify({
            guestName: guestName.trim(),
            attendance,
            guestCount: attendance === "yes" ? guestCount : 0,
            phone: phone.trim(),
            message: message.trim(),
          }),
        });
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
      className="relative overflow-hidden bg-[#FAF6EE] px-4 pt-16 pb-28 sm:px-6 sm:pb-32"
    >
      <div
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(198,162,90,0.15) 0%, rgba(250,246,238,0) 70%)",
        }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      <div className="relative z-10 mx-auto max-w-lg">
        {/* Private Invitation Card Frame */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: LUXURY_EASE }}
          className="relative mt-6 rounded-[28px] border border-[#C6A25A]/80 bg-[#FFFDF9] p-2.5 shadow-[0_24px_60px_rgba(30,59,47,0.11)] sm:p-3"
        >
          <div className="rounded-[21px] border border-[#E5D7BE] px-5 pt-4 pb-8 sm:px-9 sm:pb-10">
            <TopBotanicalCrest />

            {/* Private Invite Badge & Couple Line */}
            <div className="text-center">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A25A]/65 bg-[#FAF6EE] px-3.5 py-1 text-[9px] font-semibold uppercase tracking-[0.28em] text-[#8E6E35]">
                <KeyRound size={11} className="text-[#1E3B2F]" />
                <span>
                  {t("PRIVATE INVITATION RSVP", "သီးသန့်ဖိတ်စာ တုံ့ပြန်လွှာ")}
                </span>
              </div>

              <h2
                style={{
                  fontFamily:
                    "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                }}
                className="mt-2 text-5xl font-normal leading-tight text-[#1E3B2F] sm:text-6xl"
              >
                Dithar &amp; NAY YI
              </h2>

              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#6E5A47]">
                {t(
                  "Dithar KYAW & DR. Nay Yi Yi Htoo",
                  "မောင်ဒီသာကျော် & ဒေါက်တာနေရီရီထူး"
                )}
              </p>

              {/* Event Date & Venue Strip */}
              <div className="mx-auto mt-3.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 rounded-2xl border border-[#EAE0CE] bg-[#FAF6EE]/70 px-4 py-2 text-[10px] font-medium tracking-[0.14em] text-[#1E3B2F]">
                <span>03 JAN 2027 · 6:00 PM</span>
                <span className="text-[#C6A25A]">•</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin size={11} className="text-[#8E6E35]" />
                  LOTTE HOTEL YANGON
                </span>
              </div>

              <div className="mx-auto my-4 flex max-w-[160px] items-center justify-center gap-3">
                <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C6A25A]" />
                <span className="text-[10px] text-[#8E6E35]">✦</span>
                <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C6A25A]" />
              </div>

              <p
                className={`mx-auto max-w-xs text-[#5C4D3C] ${
                  language === "my"
                    ? "font-myanmar text-xs leading-relaxed"
                    : "font-serif italic text-xs leading-relaxed sm:text-[13px]"
                }`}
              >
                {t(
                  "Kindly reserve your place and confirm your attendance for our celebration.",
                  "ကျွန်တော်တို့၏ မင်္ဂလာဧည့်ခံပွဲအတွက် ကြွရောက်မည့် အခြေအနေကို အတည်ပြုပေးပါရန်။"
                )}
              </p>
            </div>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="rsvp-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.45, ease: LUXURY_EASE }}
                  className="mt-7 rounded-2xl border border-[#C6A25A]/80 bg-gradient-to-b from-[#FAF6EE] to-[#FFFDF9] px-6 py-7 text-center shadow-inner"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#C6A25A] bg-[#1E3B2F] text-[#E5C675] shadow-xs">
                    <Check size={20} strokeWidth={2.2} />
                  </div>

                  <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.3em] text-[#8E6E35]">
                    {t("INVITATION CONFIRMED", "တုံ့ပြန်မှု အတည်ပြုပြီး")}
                  </p>

                  <h3
                    style={{
                      fontFamily:
                        "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                    }}
                    className="mt-1 text-4xl text-[#1E3B2F]"
                  >
                    {guestName}
                  </h3>

                  <p
                    className={`mt-2 text-[#4A3F35] ${
                      language === "my"
                        ? "font-myanmar text-xs leading-relaxed"
                        : "font-serif italic text-sm leading-relaxed"
                    }`}
                  >
                    {attendance === "yes"
                      ? t(
                          `Reserved for ${guestCount} ${
                            guestCount === 1 ? "guest" : "guests"
                          } · Lotte Hotel Yangon`,
                          `ဧည့်သည် (${guestCount}) ဦးစာ မှတ်သားပြီးပါပြီ · Lotte Hotel Yangon`
                        )
                      : t(
                          "Thank you for letting us know. We will miss you on our special day.",
                          "အကြောင်းပြန်ပေးသည့်အတွက် ကျေးဇူးတင်ပါသည်။"
                        )}
                  </p>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-[#C6A25A] bg-white px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#1E3B2F] transition hover:bg-[#FAF6EE]"
                  >
                    {t("Submit Another Response", "နောက်တစ်ဦး ထပ်ဖြည့်မည်")}
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="rsvp-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-6 space-y-5"
                >
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#4A3F35]">
                      <User size={13} className="text-[#8E6E35]" />
                      <span>{t("Guest Name", "ဧည့်သည်တော်အမည်")}</span>
                      <span className="text-[#B85A4A]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder={t("Enter your name", "သင့်အမည် ရေးထည့်ပါ")}
                      className="w-full rounded-xl border border-[#DFD2BA] bg-[#FAF6EE]/55 px-4 py-2.5 text-sm text-[#2A211C] outline-none transition placeholder:text-[#A39382] focus:border-[#C6A25A] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="mb-2 flex items-center gap-1.5 text-xs font-medium text-[#4A3F35]">
                      <CalendarCheck size={13} className="text-[#8E6E35]" />
                      <span>{t("Attendance", "တက်ရောက်နိုင်မှု")}</span>
                      <span className="text-[#B85A4A]">*</span>
                    </label>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setAttendance("yes")}
                        className={`flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-left text-xs font-medium transition ${
                          attendance === "yes"
                            ? "border-[#1E3B2F] bg-[#1E3B2F] text-[#FAF6EE] shadow-[0_6px_16px_rgba(30,59,47,0.18)]"
                            : "border-[#DFD2BA] bg-[#FAF6EE]/55 text-[#4A3F35] hover:border-[#C6A25A]"
                        }`}
                      >
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                            attendance === "yes"
                              ? "border-[#E5C675] bg-[#E5C675]"
                              : "border-[#B8A58B] bg-white"
                          }`}
                        >
                          {attendance === "yes" && (
                            <span className="h-1.5 w-1.5 rounded-full bg-[#1E3B2F]" />
                          )}
                        </span>
                        <span className="truncate">
                          {t("Will Attend", "တက်ရောက်မည်")}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setAttendance("no")}
                        className={`flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-left text-xs font-medium transition ${
                          attendance === "no"
                            ? "border-[#1E3B2F] bg-[#1E3B2F] text-[#FAF6EE] shadow-[0_6px_16px_rgba(30,59,47,0.18)]"
                            : "border-[#DFD2BA] bg-[#FAF6EE]/55 text-[#4A3F35] hover:border-[#C6A25A]"
                        }`}
                      >
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                            attendance === "no"
                              ? "border-[#E5C675] bg-[#E5C675]"
                              : "border-[#B8A58B] bg-white"
                          }`}
                        >
                          {attendance === "no" && (
                            <span className="h-1.5 w-1.5 rounded-full bg-[#1E3B2F]" />
                          )}
                        </span>
                        <span className="truncate">
                          {t("Not Attend", "မတက်ရောက်နိုင်ပါ")}
                        </span>
                      </button>
                    </div>
                  </div>

                  {attendance === "yes" && (
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#4A3F35]">
                        <Users size={13} className="text-[#8E6E35]" />
                        <span>{t("Number of Guests", "တက်ရောက်မည့် ဦးရေ")}</span>
                        <span className="text-[#B85A4A]">*</span>
                      </label>

                      <div className="flex items-center justify-between rounded-full border border-[#DFD2BA] bg-[#FAF6EE]/55 px-2.5 py-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            setGuestCount((prev) => Math.max(1, prev - 1))
                          }
                          disabled={guestCount <= 1}
                          aria-label="Decrease guests"
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8C7A8] bg-white text-[#1E3B2F] transition hover:border-[#C6A25A] disabled:opacity-40"
                        >
                          <Minus size={14} />
                        </button>

                        <span className="font-serif text-sm font-medium text-[#1E3B2F]">
                          {language === "en"
                            ? `${guestCount} ${
                                guestCount === 1 ? "guest" : "guests"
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
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8C7A8] bg-white text-[#1E3B2F] transition hover:border-[#C6A25A] disabled:opacity-40"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <p className="mt-1 pl-2 font-serif italic text-[11px] text-[#8E6E35]">
                        {t("Including yourself", "မိမိအပါအဝင် ဦးရေ")}
                      </p>
                    </div>
                  )}

                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#4A3F35]">
                      <Phone size={13} className="text-[#8E6E35]" />
                      <span>
                        {t("Phone / Viber Number", "ဖုန်း / Viber နံပါတ်")}{" "}
                        <span className="font-serif italic text-[11px] text-[#8E6E35]">
                          ({t("optional", "ထည့်လိုကထည့်ရန်")})
                        </span>
                      </span>
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="09..."
                      className="w-full rounded-xl border border-[#DFD2BA] bg-[#FAF6EE]/55 px-4 py-2.5 text-sm text-[#2A211C] outline-none transition placeholder:text-[#A39382] focus:border-[#C6A25A] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#4A3F35]">
                      <MessageSquare size={13} className="text-[#8E6E35]" />
                      <span>
                        {t(
                          "Special Request / Wishes",
                          "အမှာစကား / ဆုတောင်းစကား"
                        )}{" "}
                        <span className="font-serif italic text-[11px] text-[#8E6E35]">
                          ({t("optional", "ထည့်လိုကထည့်ရန်")})
                        </span>
                      </span>
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t(
                        "Write a warm note for Dithar & NAY YI...",
                        "ဒီသာကျော် နှင့် နေရီရီထူး တို့အတွက် အမှာစကား ရေးသားပါ..."
                      )}
                      className="w-full rounded-xl border border-[#DFD2BA] bg-[#FAF6EE]/55 px-4 py-2.5 text-sm text-[#2A211C] outline-none transition placeholder:text-[#A39382] focus:border-[#C6A25A] focus:bg-white"
                    />
                  </div>

                  <div className="pt-2 text-center">
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                      whileTap={{ scale: isSubmitting ? 1 : 0.97 }}
                      className="inline-flex min-w-[190px] items-center justify-center gap-2 rounded-full border border-[#C6A25A] bg-gradient-to-r from-[#1E3B2F] via-[#26493A] to-[#1E3B2F] px-8 py-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#FAF6EE] shadow-[0_12px_28px_rgba(30,59,47,0.22)] transition hover:brightness-110 disabled:opacity-70"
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
                          <span>{t("SUBMIT", "အတည်ပြုမည်")}</span>
                          <Send size={13} className="text-[#E5C675]" />
                        </>
                      )}
                    </motion.button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            <div className="mt-7 flex justify-center">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#C6A25A]/70 bg-[#FAF6EE] text-[#8E6E35]">
                <Sparkles size={12} />
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}