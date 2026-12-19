"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "./LanguageContext";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

// မင်္ဂလာဧည့်ခံပွဲ အချိန် — တနင်္ဂနွေ၊ ၃ ဇန်နဝါရီ ၂၀၂၇ · ညနေ ၆:၀၀ (Yangon Time)
const WEDDING_TARGET_MS = new Date("2027-01-03T18:00:00+06:30").getTime();
const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

function calculateTimeLeft(): TimeLeft {
  const diff = Math.max(0, WEDDING_TARGET_MS - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

// အကွေးဆွဲကြိုးတန်းပေါ်မှ ရွှေကွင်းဆက်ပုတီးလေးများ တွက်ချက်ခြင်း
const SWAG_LINKS = Array.from({ length: 49 }, (_, i) => {
  const t = i / 48;
  const x = 40 + t * 720;
  const y = 14 + 4 * 66 * t * (1 - t);
  const scale = 0.78 + 0.34 * Math.sin(Math.PI * t);
  return { id: i, x, y, scale, isAccent: i % 4 === 0 };
});

export function Countdown() {
  const { t } = useLanguage();
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const current = timeLeft ?? { days: 0, hours: 0, minutes: 0, seconds: 0 };

  const trackProgress = Math.min(
    88,
    Math.max(14, Math.round(((365 - Math.min(365, current.days)) / 365) * 100))
  );

  const gauges = [
    {
      value: current.days,
      max: 365,
      labelEn: "Days",
      labelMy: "ရက်",
      staggerClass: "mt-0",
      delay: 0.2,
      sway: 1.8,
      swayDuration: 4.4,
    },
    {
      value: current.hours,
      max: 24,
      labelEn: "Hours",
      labelMy: "နာရီ",
      staggerClass: "mt-3 md:mt-5",
      delay: 0.32,
      sway: -1.6,
      swayDuration: 4.8,
    },
    {
      value: current.minutes,
      max: 60,
      labelEn: "Minutes",
      labelMy: "မိနစ်",
      staggerClass: "mt-1 md:mt-2",
      delay: 0.44,
      sway: 1.9,
      swayDuration: 4.2,
    },
    {
      value: current.seconds,
      max: 60,
      labelEn: "Seconds",
      labelMy: "စက္ကန့်",
      staggerClass: "mt-4 md:mt-6",
      delay: 0.56,
      sway: -1.7,
      swayDuration: 5.0,
    },
  ];

  const radius = 52;
  const circumference = 2 * Math.PI * radius;

  return (
    <section
      id="countdown"
      className="relative flex flex-col items-center overflow-hidden bg-[#FAF6EE]"
    >
      {/* အပေါ်ပိုင်း — ပန်းမုခ်ဦးနှင့် ရွှေတိဂုံဘုရား နောက်ခံရှုခင်း */}
      <div className="relative flex w-full flex-col items-center justify-between px-3 pt-14 pb-20 sm:px-4 sm:pt-16 sm:pb-24">
        <div
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(250,246,238,0.65) 0%, rgba(250,246,238,0.22) 45%, rgba(250,246,238,0.2) 78%, rgba(250,246,238,0.95) 100%), url("/countdown-bg.jpg")`,
          }}
          className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center"
        />

        {/* ဘယ်နှင့်ညာ နွေးထွေးသော အလင်းရောင် မှိတ်တုတ် Effect */}
        <motion.div
          animate={{ opacity: [0.3, 0.65, 0.38, 0.6, 0.3], scale: [1, 1.08, 0.98, 1.05, 1] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute bottom-24 left-[12%] z-0 hidden h-28 w-28 rounded-full bg-[#FFD88A]/45 blur-2xl md:block"
        />
        <motion.div
          animate={{ opacity: [0.4, 0.62, 0.32, 0.68, 0.4], scale: [1.04, 0.96, 1.08, 1, 1.04] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute bottom-24 right-[12%] z-0 hidden h-28 w-28 rounded-full bg-[#FFD88A]/45 blur-2xl md:block"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
          {/* Top Floral Monogram Crest (A & S) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: LUXURY_EASE }}
            className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#C6A25A]/75 bg-[#FAF6EE]/85 shadow-[0_10px_28px_rgba(62,46,34,0.12)] backdrop-blur-md sm:h-26 sm:w-26"
          >
            <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border border-dashed border-[#9C7E4F]/65">
              <span className="text-[7px] uppercase tracking-[0.26em] text-[#9C7E4F]">
                EST · 2027
              </span>
              <span
                style={{
                  fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                }}
                className="text-3xl leading-none text-[#3E2E22]"
              >
                A&amp;S
              </span>
              <span className="mt-0.5 text-[6px] uppercase tracking-[0.26em] text-[#7A634A]">
                FOREVER
              </span>
            </div>
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 0.1, ease: LUXURY_EASE }}
            style={{
              fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
            }}
            className="mt-3 text-5xl font-normal text-[#3E2E22] sm:text-6xl"
          >
            Countdown
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2, ease: LUXURY_EASE }}
            className="mt-1 text-[10px] font-medium uppercase tracking-[0.34em] text-[#7A634A] sm:text-xs"
          >
            {t(
              "COUNTING DOWN TO OUR FOREVER",
              "မင်္ဂလာအခမ်းအနား စတင်ရန် လိုတော့သည့်အချိန်"
            )}
          </motion.p>

          {/* Luxury Golden Timeline Bar with Heart Icon */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.92 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.95, delay: 0.25, ease: LUXURY_EASE }}
            className="relative mt-6 w-full max-w-xl px-1 sm:px-4"
          >
            <div className="relative flex h-11 items-center rounded-full border border-[#D8C7A8] bg-[#FAF6EE]/85 px-4 shadow-[0_8px_24px_rgba(62,46,34,0.1)] backdrop-blur-md sm:px-5">
              <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#9C7E4F]">
                NOW
              </span>

              <div className="relative mx-3 h-1.5 flex-1 rounded-full bg-[#E8DEC8] sm:mx-4">
                <motion.div
                  initial={{ width: "0%" }}
                  whileInView={{ width: `${trackProgress}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, delay: 0.4, ease: LUXURY_EASE }}
                  className="h-full rounded-full bg-gradient-to-r from-[#3E2E22] via-[#9C7E4F] to-[#D4B46A]"
                />

                {/* Animated Golden Heart Marker */}
                <motion.div
                  initial={{ left: "0%" }}
                  whileInView={{ left: `${trackProgress}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, delay: 0.4, ease: LUXURY_EASE }}
                  className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
                >
                  <motion.div
                    animate={{ scale: [1, 1.18, 1] }}
                    transition={{
                      duration: 1.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D8C7A8] bg-[#FAF6EE] shadow-[0_4px_12px_rgba(156,126,79,0.35)]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-3.5 w-3.5 fill-[#9C7E4F]"
                    >
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </motion.div>
                </motion.div>
              </div>

              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#3E2E22]">
                JAN 3
              </span>
            </div>
          </motion.div>

          {/* 4 Glassmorphism Luxury Hanging Chronograph Cards */}
          <div className="mt-8 grid w-full max-w-3xl grid-cols-4 items-start gap-2 sm:gap-4 md:gap-6">
            {gauges.map((item) => {
              const progress = Math.min(1, item.value / item.max);
              const dashOffset = circumference * (1 - progress);

              return (
                <motion.div
                  key={item.labelEn}
                  initial={{ opacity: 0, y: 24, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.85,
                    delay: item.delay,
                    ease: LUXURY_EASE,
                  }}
                  className={`flex flex-col items-center ${item.staggerClass}`}
                >
                  {/* ချိတ်ကြိုးတိုလေး */}
                  <div className="h-3 w-[1px] bg-[#9C7E4F]/55 sm:h-4" />

                  <motion.div
                    animate={{ rotate: [item.sway, -item.sway, item.sway] }}
                    transition={{
                      duration: item.swayDuration,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    style={{ transformOrigin: "top center" }}
                    whileHover={{ y: -4, transition: { duration: 0.3 } }}
                    className="group relative flex w-full flex-col items-center justify-center rounded-2xl border border-[#D8C7A8]/80 bg-[#FAF6EE]/80 px-1.5 py-3 shadow-[0_12px_28px_rgba(62,46,34,0.1)] backdrop-blur-md sm:rounded-3xl sm:px-3 sm:py-4 md:px-4 md:py-5"
                  >
                    <span className="mb-1.5 h-1.5 w-1.5 rounded-full border border-[#9C7E4F] bg-[#FAF6EE] sm:mb-2 sm:h-2 sm:w-2" />

                    <div className="relative flex h-16 w-16 items-center justify-center sm:h-24 sm:w-24 md:h-28 md:w-28">
                      <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
                        <circle
                          cx="60"
                          cy="60"
                          r={radius}
                          fill="none"
                          stroke="#E6DBC4"
                          strokeWidth="4.5"
                        />
                        <circle
                          cx="60"
                          cy="60"
                          r="45"
                          fill="none"
                          stroke="#9C7E4F"
                          strokeOpacity="0.35"
                          strokeWidth="2"
                          strokeDasharray="1.5 6.35"
                        />
                        <circle
                          cx="60"
                          cy="60"
                          r={radius}
                          fill="none"
                          stroke="#9C7E4F"
                          strokeWidth="5"
                          strokeLinecap="round"
                          strokeDasharray={circumference}
                          strokeDashoffset={dashOffset}
                          className="transition-all duration-700 ease-out"
                        />
                      </svg>

                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="font-serif text-lg font-semibold leading-none tracking-tight text-[#3E2E22] sm:text-2xl md:text-3xl">
                          {String(item.value).padStart(2, "0")}
                        </span>
                        <span
                          style={{
                            fontFamily:
                              "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                          }}
                          className="mt-0.5 text-xs leading-none text-[#9C7E4F] sm:text-base md:text-lg"
                        >
                          {t(item.labelEn, item.labelMy)}
                        </span>
                      </div>
                    </div>

                    <div className="mt-2 h-[1px] w-6 bg-[#C6A25A]/55 transition-all duration-300 group-hover:w-12 sm:mt-2.5 sm:w-8 md:w-10" />
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          {/* Romantic Quote */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.95, delay: 0.55, ease: LUXURY_EASE }}
            className="mt-10 max-w-md rounded-full border border-[#D8C7A8]/50 bg-[#FAF6EE]/65 px-7 py-2.5 shadow-[0_8px_24px_rgba(62,46,34,0.06)] backdrop-blur-sm sm:mt-12"
          >
            <p className="font-serif italic text-sm leading-relaxed tracking-wide text-[#3E2E22] sm:text-base">
              {t(
                "Two hearts, one love,",
                "နှလုံးသားနှစ်ခု၊ ချစ်ခြင်းတစ်ခု၊"
              )}
              <br />
              {t(
                "one beautiful beginning.",
                "လှပသော ဘဝအစတစ်ခု။"
              )}
            </p>
          </motion.div>
        </div>
      </div>

      {/* အောက်ခြေ Transition Area — ရွှေကွင်းဆက်အကွေးတန်း */}
      <div className="relative z-10 flex w-full flex-col items-center justify-center bg-[#FAF6EE] px-4 pt-2 pb-10">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, ease: LUXURY_EASE }}
          className="w-full max-w-2xl"
        >
          <svg
            viewBox="0 0 800 125"
            className="h-auto w-full overflow-visible drop-shadow-[0_6px_12px_rgba(110,90,71,0.16)]"
            fill="none"
          >
            <defs>
              <radialGradient id="goldBeadGrad" cx="35%" cy="30%" r="65%">
                <stop offset="0%" stopColor="#FFF8E7" />
                <stop offset="45%" stopColor="#D9B76E" />
                <stop offset="100%" stopColor="#8E6E35" />
              </radialGradient>
              <radialGradient id="espressoBeadGrad" cx="35%" cy="30%" r="65%">
                <stop offset="0%" stopColor="#6E523D" />
                <stop offset="60%" stopColor="#3E2E22" />
                <stop offset="100%" stopColor="#261B13" />
              </radialGradient>
            </defs>

            <path
              d="M 40 14 Q 400 146 760 14"
              stroke="#C6A25A"
              strokeWidth="1.2"
              strokeOpacity="0.65"
            />

            {SWAG_LINKS.map((link) => (
              <circle
                key={link.id}
                cx={link.x}
                cy={link.y}
                r={(link.isAccent ? 5.2 : 4.2) * link.scale}
                fill={
                  link.isAccent
                    ? "url(#espressoBeadGrad)"
                    : "url(#goldBeadGrad)"
                }
                stroke="#FFFDF9"
                strokeWidth="0.6"
              />
            ))}

            <motion.g
              animate={{ rotate: [-2.2, 2.2, -2.2] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: "400px 80px" }}
            >
              <circle
                cx="400"
                cy="86"
                r="3.2"
                stroke="#8E6E35"
                strokeWidth="1.3"
                fill="#FAF6EE"
              />
              <path
                d="M400 89 C405 96, 408 101, 408 106 C408 110.5, 404.4 114, 400 114 C395.6 114, 392 110.5, 392 106 C392 101, 395 96, 400 89 Z"
                fill="url(#goldBeadGrad)"
                stroke="#FFFDF9"
                strokeWidth="0.8"
              />
              <circle
                cx="400"
                cy="105.5"
                r="3.2"
                fill="#3E2E22"
                stroke="#FAF6EE"
                strokeWidth="0.6"
              />
            </motion.g>
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
