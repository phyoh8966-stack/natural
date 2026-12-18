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
      staggerClass: "translate-y-0",
      delay: 0.25,
    },
    {
      value: current.hours,
      max: 24,
      labelEn: "Hours",
      labelMy: "နာရီ",
      staggerClass: "translate-y-2.5 md:translate-y-4",
      delay: 0.38,
    },
    {
      value: current.minutes,
      max: 60,
      labelEn: "Minutes",
      labelMy: "မိနစ်",
      staggerClass: "translate-y-0.5 md:translate-y-1",
      delay: 0.5,
    },
    {
      value: current.seconds,
      max: 60,
      labelEn: "Seconds",
      labelMy: "စက္ကန့်",
      staggerClass: "translate-y-3 md:translate-y-5",
      delay: 0.62,
    },
  ];

  const radius = 52;
  const circumference = 2 * Math.PI * radius;

  return (
    <section
      id="countdown"
      className="relative flex flex-col items-center overflow-hidden bg-[#FAF6EE]"
    >
      {/* အပေါ်ပိုင်း — ရေကန်၊ မီးအိမ် ၂ လုံးနှင့် Track Car မြင်ကွင်း */}
      <div className="relative flex w-full flex-col items-center justify-between px-3 pt-20 pb-24 sm:px-4 sm:pb-28">
        {/* Background Image with Left/Right Lanterns & GT Car */}
        <div
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(250,247,240,0.68) 0%, rgba(250,247,240,0.28) 45%, rgba(250,247,240,0.22) 78%, rgba(250,247,240,0.94) 100%), url("/countdown-bg.jpg")`,
          }}
          className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center"
        />

        {/* ဘယ်နှင့်ညာ ဖယောင်းတိုင်မီးအိမ် ၂ လုံးပေါ်မှ နွေးထွေးသော မီးရောင်မှိတ်တုတ် Effect */}
        <motion.div
          animate={{ opacity: [0.35, 0.7, 0.42, 0.65, 0.35], scale: [1, 1.08, 0.98, 1.05, 1] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute bottom-24 left-[12%] z-0 hidden h-28 w-28 rounded-full bg-[#FFD88A]/45 blur-2xl md:block"
        />
        <motion.div
          animate={{ opacity: [0.45, 0.68, 0.35, 0.72, 0.45], scale: [1.04, 0.96, 1.08, 1, 1.04] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute bottom-24 right-[12%] z-0 hidden h-28 w-28 rounded-full bg-[#FFD88A]/45 blur-2xl md:block"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
          {/* Top Motorsport & Floral Crest (D & N) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: LUXURY_EASE }}
            className="relative flex h-28 w-28 items-center justify-center rounded-full border border-[#C6A25A]/70 bg-[#FFFDF9]/90 shadow-[0_12px_32px_rgba(42,33,28,0.12)] backdrop-blur-sm"
          >
            <div className="flex h-22 w-22 flex-col items-center justify-center rounded-full border border-dashed border-[#8E6E35]/60">
              <span className="text-[8px] uppercase tracking-[0.28em] text-[#8E6E35]">
                EST · 2027
              </span>
              <span
                style={{
                  fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                }}
                className="text-3xl leading-none text-[#1E3B2F]"
              >
                D&amp;N
              </span>
              <span className="mt-0.5 text-[7px] uppercase tracking-[0.25em] text-[#7D6B56]">
                GRAND TOUR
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
            className="mt-4 text-5xl font-normal text-[#1E3B2F] sm:text-6xl"
          >
            Countdown
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2, ease: LUXURY_EASE }}
            className="mt-1 text-[10px] font-medium uppercase tracking-[0.34em] text-[#5C4D3C] sm:text-xs"
          >
            {t(
              "OUR GOLDEN DAY IS HERE · RACING TO FOREVER",
              "မင်္ဂလာအခမ်းအနား စတင်ရန် လိုတော့သည့်အချိန်"
            )}
          </motion.p>

          {/* Luxury Race Track Bar & Animated GT Car */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.92 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.95, delay: 0.25, ease: LUXURY_EASE }}
            className="relative mt-8 w-full max-w-2xl px-1 sm:px-4"
          >
            <div className="relative flex h-12 items-center rounded-full border border-[#C6A25A]/75 bg-[#FFFDF9]/88 px-4 shadow-[0_10px_28px_rgba(42,33,28,0.12)] backdrop-blur-md sm:px-5">
              <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#8E6E35]">
                START
              </span>

              <div className="relative mx-3 h-2 flex-1 rounded-full bg-[#E8DEC8] sm:mx-4">
                <motion.div
                  initial={{ width: "0%" }}
                  whileInView={{ width: `${trackProgress}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, delay: 0.4, ease: LUXURY_EASE }}
                  className="h-full rounded-full bg-gradient-to-r from-[#1E3B2F] via-[#8E6E35] to-[#C6A25A]"
                />

                <motion.div
                  initial={{ left: "0%" }}
                  whileInView={{ left: `${trackProgress}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, delay: 0.4, ease: LUXURY_EASE }}
                  className="absolute -top-5 -translate-x-1/2"
                >
                  <motion.div
                    animate={{ y: [0, -1.5, 0] }}
                    transition={{
                      duration: 0.7,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="flex flex-col items-center"
                  >
                    <svg
                      viewBox="0 0 92 34"
                      className="h-8 w-16 drop-shadow-[0_3px_4px_rgba(30,59,47,0.32)]"
                      fill="none"
                    >
                      {/* နောက်တွဲ ကုန်တင်ဘောက်စ် (Cargo Box) */}
                      <rect
                        x="6"
                        y="5"
                        width="52"
                        height="19"
                        rx="2"
                        fill="#1E3B2F"
                        stroke="#C6A25A"
                        strokeWidth="1.4"
                      />
                      {/* ဘောက်စ်ပေါ်က ရွှေရောင်အစင်းကြောင်း */}
                      <line
                        x1="9"
                        y1="14.5"
                        x2="55"
                        y2="14.5"
                        stroke="#E5C675"
                        strokeWidth="1.5"
                      />
                      {/* နောက်မီးနီ */}
                      <rect x="6" y="18" width="2" height="4" rx="0.8" fill="#E05A47" />

                      {/* ခေါင်းခန်းနှင့် ဘောက်စ် ချိတ်ဆက်တံ */}
                      <rect x="58" y="20" width="4" height="3" fill="#142920" />

                      {/* ရှေ့ခေါင်းခန်း (Truck Cab) */}
                      <path
                        d="M61 9.5H72.5C74.5 9.5 76 10.6 77 12.4L81.5 17.5C82.5 18.6 83 20 83 21.5V23C83 23.8 82.3 24.5 81.5 24.5H61V9.5Z"
                        fill="#172F25"
                        stroke="#C6A25A"
                        strokeWidth="1.4"
                      />
                      {/* ခေါင်းခန်း လေကာမှန် */}
                      <path
                        d="M68 11.5H72.2C73.4 11.5 74.4 12.2 75 13.2L78 16.8H68V11.5Z"
                        fill="#FAF6EE"
                        fillOpacity="0.92"
                      />
                      {/* ခေါင်းခန်း ရွှေမျဉ်းနှင့် ရှေ့မီး */}
                      <line
                        x1="62"
                        y1="19"
                        x2="81"
                        y2="19"
                        stroke="#E5C675"
                        strokeWidth="1.2"
                      />
                      <rect x="81.5" y="19.5" width="2.2" height="2.6" rx="1" fill="#FFF8DC" />

                      {/* ဘီး ၃ ဘီး (အနောက် ၂ ဘီး + အရှေ့ ၁ ဘီး) */}
                      <circle cx="17" cy="25" r="4.6" fill="#2A211C" stroke="#C6A25A" strokeWidth="1.4" />
                      <circle cx="17" cy="25" r="1.8" fill="#FAF6EE" />

                      <circle cx="28" cy="25" r="4.6" fill="#2A211C" stroke="#C6A25A" strokeWidth="1.4" />
                      <circle cx="28" cy="25" r="1.8" fill="#FAF6EE" />

                      <circle cx="72" cy="25" r="4.6" fill="#2A211C" stroke="#C6A25A" strokeWidth="1.4" />
                      <circle cx="72" cy="25" r="1.8" fill="#FAF6EE" />
                    </svg>
                  </motion.div>
                </motion.div>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="grid h-4 w-5 grid-cols-3 grid-rows-2 overflow-hidden rounded-[2px] border border-[#8E6E35]/60">
                  <span className="bg-[#1E3B2F]" />
                  <span className="bg-[#FFFDF9]" />
                  <span className="bg-[#1E3B2F]" />
                  <span className="bg-[#FFFDF9]" />
                  <span className="bg-[#1E3B2F]" />
                  <span className="bg-[#FFFDF9]" />
                </span>
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#1E3B2F]">
                  FINISH
                </span>
              </div>
            </div>
          </motion.div>

          {/* 4 Luxury Automotive Chronograph Dials (ဖုန်းမှာလည်း PC ကလို 4 ကတ် တစ်တန်းတည်း) */}
          <div className="mt-10 grid w-full max-w-3xl grid-cols-4 gap-2 sm:gap-4 md:gap-6">
            {gauges.map((item) => {
              const progress = Math.min(1, item.value / item.max);
              const dashOffset = circumference * (1 - progress);

              return (
                <motion.div
                  key={item.labelEn}
                  initial={{ opacity: 0, y: 28, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.85,
                    delay: item.delay,
                    ease: LUXURY_EASE,
                  }}
                  whileHover={{ y: -5, transition: { duration: 0.3 } }}
                  className={`group relative flex flex-col items-center justify-center rounded-2xl border border-[#C6A25A]/70 bg-[#FFFDF9]/92 px-1.5 py-3.5 shadow-[0_14px_30px_rgba(42,33,28,0.12)] backdrop-blur-md sm:rounded-3xl sm:px-3 sm:py-5 md:px-4 md:py-6 md:shadow-[0_18px_40px_rgba(42,33,28,0.14)] ${item.staggerClass}`}
                >
                  <span className="mb-1.5 h-1.5 w-1.5 rounded-full border border-[#8E6E35] bg-[#FAF6EE] sm:mb-2.5 sm:h-2 sm:w-2 md:mb-3" />

                  <div className="relative flex h-16 w-16 items-center justify-center sm:h-24 sm:w-24 md:h-32 md:w-32">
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
                        stroke="#8E6E35"
                        strokeOpacity="0.35"
                        strokeWidth="2"
                        strokeDasharray="1.5 6.35"
                      />
                      <circle
                        cx="60"
                        cy="60"
                        r={radius}
                        fill="none"
                        stroke="#1E3B2F"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={dashOffset}
                        className="transition-all duration-700 ease-out"
                      />
                    </svg>

                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-serif text-lg font-semibold leading-none tracking-tight text-[#1E3B2F] sm:text-2xl md:text-4xl">
                        {String(item.value).padStart(2, "0")}
                      </span>
                      <span
                        style={{
                          fontFamily:
                            "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                        }}
                        className="mt-0.5 text-xs leading-none text-[#8E6E35] sm:text-base md:text-xl"
                      >
                        {t(item.labelEn, item.labelMy)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-2 h-[1px] w-6 bg-[#C6A25A]/50 transition-all duration-300 group-hover:w-12 sm:mt-3 sm:w-8 md:w-10 md:group-hover:w-16" />
                </motion.div>
              );
            })}
          </div>

          {/* ဖယောင်းတိုင်မီးအိမ် ၂ လုံးကြား ရေပြင်ပေါ်ရှိ Romantic Quote */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.95, delay: 0.55, ease: LUXURY_EASE }}
            className="mt-14 max-w-md rounded-full bg-[#FFFDF9]/55 px-7 py-3 shadow-[0_8px_24px_rgba(42,33,28,0.06)] backdrop-blur-xs sm:mt-16"
          >
            <p className="font-serif italic text-base leading-relaxed tracking-wide text-[#2A211C] sm:text-lg">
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

      {/* အောက်ခြေ Transition Area — ပုလဲကြိုးကွေးအစား Track Car ရွှေကွင်းဆက်နှင့် D&N ဆွဲသီး အကွေးတန်း */}
      <div className="relative z-10 flex w-full flex-col items-center justify-center bg-[#FAF6EE] px-4 pt-4 pb-10">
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
              <radialGradient id="emeraldBeadGrad" cx="35%" cy="30%" r="65%">
                <stop offset="0%" stopColor="#4A7A65" />
                <stop offset="60%" stopColor="#1E3B2F" />
                <stop offset="100%" stopColor="#11241C" />
              </radialGradient>
            </defs>

            {/* Fine Gold Wire Base Curve */}
            <path
              d="M 40 14 Q 400 146 760 14"
              stroke="#C6A25A"
              strokeWidth="1.2"
              strokeOpacity="0.65"
            />

            {/* Metallic Gold & Forest-Green Enamel Links along the Curve */}
            {SWAG_LINKS.map((link) => (
              <circle
                key={link.id}
                cx={link.x}
                cy={link.y}
                r={(link.isAccent ? 5.2 : 4.2) * link.scale}
                fill={
                  link.isAccent
                    ? "url(#emeraldBeadGrad)"
                    : "url(#goldBeadGrad)"
                }
                stroke="#FFFDF9"
                strokeWidth="0.6"
              />
            ))}

            {/* Center Hanging Teardrop Medallion Charm */}
            <motion.g
              animate={{ rotate: [-2.2, 2.2, -2.2] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: "400px 80px" }}
            >
              {/* Small Jump Ring */}
              <circle
                cx="400"
                cy="86"
                r="3.2"
                stroke="#8E6E35"
                strokeWidth="1.3"
                fill="#FAF6EE"
              />
              {/* Teardrop / Crest Pendant */}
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
                fill="#1E3B2F"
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