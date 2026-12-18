"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, Clock, MapPin, Sparkles } from "lucide-react";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export function InvitationCard() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      id="invitation"
      className="relative flex flex-col items-center justify-center overflow-hidden bg-[#FAF6EE] px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Subtle Ambient Gold Glow */}
      <div
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(198,162,90,0.16) 0%, rgba(250,246,238,0) 70%)",
        }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      {/* Top Ornamental Divider */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: LUXURY_EASE }}
        className="relative z-10 mb-8 flex w-full max-w-xs items-center justify-center gap-3"
      >
        <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C6A25A]" />
        <Sparkles size={13} className="text-[#9C7E4F]" />
        <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C6A25A]" />
      </motion.div>

      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: LUXURY_EASE }}
        className="relative z-10 mb-8 text-center"
      >
        <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#9C7E4F] sm:text-xs">
          THE OFFICIAL INVITATION
        </p>
        <h2
          style={{
            fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
          }}
          className="mt-2 text-4xl font-normal text-[#3E2E22] sm:text-5xl"
        >
          Wedding Invitation
        </h2>
        <p className="font-myanmar mt-1 text-xs font-medium text-[#5C4D3C] sm:text-sm">
          မင်္ဂလာဧည့်ခံပွဲ ဖိတ်ကြားလွှာ
        </p>
      </motion.div>

      {/* Compact Interactive Sealed Envelope */}
      <motion.button
        type="button"
        onClick={() => setIsOpen(true)}
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        whileHover={{ y: -6, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: LUXURY_EASE }}
        className="group relative z-10 flex h-56 w-full max-w-md cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border border-[#D8C7A8] bg-gradient-to-br from-[#FFFDF9] via-[#FAF6EE] to-[#F1E8D6] shadow-[0_18px_45px_rgba(62,46,34,0.12)] sm:h-64"
      >
        {/* Envelope Flap Triangle Lines */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 400 240"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0 0 L200 132 L400 0"
            stroke="#C6A25A"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <path
            d="M0 240 L165 110 M400 240 L235 110"
            stroke="#D8C7A8"
            strokeOpacity="0.6"
            strokeWidth="1"
          />
        </svg>

        {/* Inner Dashed Border */}
        <div className="pointer-events-none absolute inset-2.5 rounded-lg border border-dashed border-[#C6A25A]/45" />

        {/* Gold Wax Seal Button */}
        <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#D4B46A] bg-gradient-to-br from-[#B59254] via-[#9C7E4F] to-[#7A5E35] shadow-[0_8px_20px_rgba(62,46,34,0.28)] transition-transform duration-300 group-hover:scale-110 sm:h-18 sm:w-18">
          <span
            style={{
              fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
            }}
            className="text-2xl leading-none text-[#FAF6EE] sm:text-3xl"
          >
            A&amp;S
          </span>
        </div>

        {/* Prompt Text */}
        <span className="font-myanmar relative z-10 mt-5 text-[11px] font-semibold tracking-wide text-[#3E2E22] transition-opacity group-hover:opacity-75 sm:text-xs">
          ဖိတ်စာအပြည့်အစုံ ဖွင့်ကြည့်ရန် နှိပ်ပါ
        </span>
        <span className="relative z-10 mt-1 text-[9px] font-medium uppercase tracking-[0.26em] text-[#9C7E4F]">
          TAP TO OPEN · 03 JAN 2027
        </span>
      </motion.button>

      {/* =========================================================
          POPUP MODAL — FULL WEDDING INVITATION DETAILS (SAMPLE)
         ========================================================= */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A1E16]/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ duration: 0.4, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#C6A25A]/85 bg-[#FFFDF9] px-5 py-7 text-center shadow-[0_28px_70px_rgba(26,18,12,0.42)] sm:px-9 sm:py-9"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close invitation"
                className="absolute top-4 right-4 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-[#D8C7A8] bg-[#FAF6EE] text-sm text-[#3E2E22] transition hover:bg-[#EFE8DA]"
              >
                ×
              </button>

              {/* Inner Decorative Frame */}
              <div className="rounded-xl border border-[#E5D7BE] bg-[#FAF6EE]/45 px-4 py-7 sm:px-7 sm:py-8">
                {/* Title & Monogram Crest */}
                <div className="flex flex-col items-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#C6A25A] bg-[#FAF6EE] shadow-2xs">
                    <span
                      style={{
                        fontFamily:
                          "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                      }}
                      className="text-2xl leading-none text-[#3E2E22]"
                    >
                      A&amp;S
                    </span>
                  </div>

                  <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.34em] text-[#9C7E4F]">
                    TOGETHER WITH OUR FAMILIES
                  </p>

                  <h2
                    style={{
                      fontFamily:
                        "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                    }}
                    className="mt-1 text-4xl font-normal leading-tight text-[#3E2E22] sm:text-5xl"
                  >
                    Wedding Invitation
                  </h2>

                  <p className="font-myanmar mt-1 text-sm font-semibold tracking-wide text-[#3E2E22] sm:text-base">
                    မင်္ဂလာဧည့်ခံပွဲ ဖိတ်ကြားလွှာ
                  </p>
                </div>

                {/* Ornamental Gold Rule */}
                <div className="mx-auto my-5 flex max-w-xs items-center justify-center gap-3">
                  <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C6A25A]" />
                  <Sparkles size={13} className="text-[#9C7E4F]" />
                  <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C6A25A]" />
                </div>

                <p className="mx-auto max-w-md font-serif italic text-xs leading-relaxed text-[#5C4D3C] sm:text-sm">
                  With joy and gratitude, we cordially invite you to celebrate
                  the wedding reception of
                </p>

                {/* Two Family & Couple Panels (Sample Details) */}
                <div className="font-myanmar mt-6 grid grid-cols-1 gap-4 text-center md:grid-cols-2">
                  {/* Groom's Side */}
                  <div className="flex flex-col justify-between rounded-2xl border border-[#E5D7BE] bg-[#FFFDF9] px-4 py-5 text-xs leading-[1.9] text-[#3E2E22]">
                    <div className="flex flex-col items-center">
                      <span className="inline-block rounded-full border border-[#C6A25A]/60 bg-[#FAF6EE] px-3.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#9C7E4F]">
                        THE GROOM
                      </span>
                    </div>

                    <div className="my-3 flex flex-1 flex-col justify-center">
                      <p className="text-[#4A3F35]">
                        ရန်ကုန်တိုင်းဒေသကြီး၊ ကမာရွတ်မြို့နယ်နေ
                      </p>
                      <p className="mt-1 font-semibold text-[#3E2E22]">
                        ဦးကျော်ဇေယျာ + ဒေါ်ခင်မာလာ
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#5C4D3C]">
                        (Founder of Golden Star Trading Co., Ltd.)
                      </p>
                      <p className="mt-1.5 text-[#4A3F35]">
                        တို့၏ &ldquo; သားကြီး &rdquo;
                      </p>
                    </div>

                    <div className="flex flex-col justify-center border-t border-[#E2D5BE] pt-3.5 md:min-h-[96px]">
                      <p className="text-sm font-bold text-[#3E2E22]">
                        မောင်အောင်ဖြိုးကျော်{" "}
                        <span className="text-[11px] font-medium text-[#5C4D3C]">
                          B.E. (IT)
                        </span>
                      </p>
                      <p className="mt-1 text-[10px] leading-relaxed text-[#5C4D3C]">
                        (Managing Director, Golden Star Trading)
                      </p>
                    </div>
                  </div>

                  {/* Bride's Side */}
                  <div className="flex flex-col justify-between rounded-2xl border border-[#E5D7BE] bg-[#FFFDF9] px-4 py-5 text-xs leading-[1.9] text-[#3E2E22]">
                    <div className="flex flex-col items-center">
                      <span className="inline-block rounded-full border border-[#C6A25A]/60 bg-[#FAF6EE] px-3.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#9C7E4F]">
                        THE BRIDE
                      </span>
                    </div>

                    <div className="my-3 flex flex-1 flex-col justify-center">
                      <p className="text-[#4A3F35]">
                        မန္တလေးတိုင်းဒေသကြီး၊ ချမ်းအေးသာစံမြို့နယ်နေ
                      </p>
                      <p className="mt-1 font-semibold text-[#3E2E22]">
                        ဦးမင်းသိန်း + ဒေါ်သီတာဝင်း
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#5C4D3C]">
                        (Shwe Mandalay Jewelry &amp; Gems)
                      </p>
                      <p className="mt-1.5 text-[#4A3F35]">
                        တို့၏ &ldquo; သမီးငယ် &rdquo;
                      </p>
                    </div>

                    <div className="flex flex-col justify-center border-t border-[#E2D5BE] pt-3.5 md:min-h-[96px]">
                      <p className="text-sm font-bold text-[#3E2E22]">
                        မဆုသန္တာ{" "}
                        <span className="text-[11px] font-medium text-[#5C4D3C]">
                          B.A. (Eco), MBA
                        </span>
                      </p>
                      <p className="mt-1 text-[10px] leading-relaxed text-[#5C4D3C]">
                        (Creative Director, Surprise Studio)
                      </p>
                    </div>
                  </div>
                </div>

                {/* Cordial Invitation Line */}
                <p className="font-myanmar mx-auto mt-6 max-w-lg text-xs leading-[1.95] text-[#3E352C] sm:text-sm">
                  တို့၏ &ldquo; မင်္ဂလာဧည့်ခံပွဲ &rdquo;
                  သို့ကြွရောက်ချီးမြှင့်ပေးပါရန် နှစ်ဖက်သောမိဘများနှင့်
                  မင်္ဂလာမောင်နှံတို့မှ ခင်မင်လေးစားစွာဖြင့်
                  ဖိတ်ကြားအပ်ပါသည်။
                </p>

                {/* 3-Column Event Details (DATE · TIME · HALL) */}
                <div className="mt-6 grid grid-cols-3 items-center gap-2 rounded-2xl border border-[#DFD0B4] bg-[#FFFDF9] px-3 py-4 text-center sm:px-6">
                  <div>
                    <span className="inline-flex items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#9C7E4F]">
                      <Calendar size={11} />
                      DATE
                    </span>
                    <p className="mt-1 font-serif text-lg font-bold text-[#3E2E22] sm:text-2xl">
                      03 JAN
                    </p>
                    <p className="text-[10px] font-medium tracking-[0.2em] text-[#5C4D3C]">
                      SUNDAY · 2027
                    </p>
                  </div>

                  <div className="border-x border-[#E5D7BE] px-2">
                    <span className="inline-flex items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#9C7E4F]">
                      <Clock size={11} />
                      TIME
                    </span>
                    <p className="mt-1 font-serif text-base font-bold text-[#3E2E22] sm:text-xl">
                      6 – 9 PM
                    </p>
                    <p className="font-myanmar text-[10px] text-[#5C4D3C]">
                      ညနေ ၆ နာရီမှ ၉ နာရီ
                    </p>
                  </div>

                  <div>
                    <span className="inline-flex items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#9C7E4F]">
                      <MapPin size={11} />
                      HALL
                    </span>
                    <p className="mt-1 font-serif text-sm font-bold text-[#3E2E22] sm:text-lg">
                      CRYSTAL
                    </p>
                    <p className="text-[10px] font-medium tracking-[0.16em] text-[#5C4D3C]">
                      BALLROOM
                    </p>
                  </div>
                </div>

                {/* Venue Address */}
                <div className="mt-5 text-center">
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#3E2E22] sm:text-sm">
                    ◆ LOTTE HOTEL YANGON ◆
                  </p>
                  <p className="mt-1 font-serif text-xs text-[#5C4D3C]">
                    No. 82, Sin Phyu Shin Avenue, Pyay Road, 6½ Mile, Hlaing
                    Township, Yangon.
                  </p>
                  <p className="font-myanmar mt-0.5 text-xs text-[#3E352C]">
                    အမှတ်(၈၂)၊ ဆင်ဖြူရှင်ရိပ်သာ၊ ပြည်လမ်း၊ ၆ မိုင်ခွဲ၊
                    လှိုင်မြို့နယ်၊ ရန်ကုန်မြို့။
                  </p>
                </div>

                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="font-myanmar mt-7 rounded-full border border-[#C6A25A] bg-[#3E2E22] px-7 py-2 text-[11px] font-medium tracking-wide text-[#FAF6EE] transition hover:bg-[#523E2F]"
                >
                  ပြန်ပိတ်ရန်
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
