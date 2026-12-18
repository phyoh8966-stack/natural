"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "./LanguageContext";

interface HeroProps {
  isRevealed?: boolean;
  onOpen?: () => void;
}

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({ isRevealed = false, onOpen }: HeroProps) {
  const { language, t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isMobile, setIsMobile] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasEnded, setHasEnded] = useState(isRevealed);
  const hasOpenedRef = useRef(isRevealed);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const finishIntro = () => {
    if (hasOpenedRef.current) return;
    hasOpenedRef.current = true;
    if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
    setHasEnded(true);
    if (onOpen) {
      onOpen();
    }
  };

  useEffect(() => {
    return () => {
      if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
    };
  }, []);

  const handleStartVideo = () => {
    if (isPlaying || hasEnded) return;
    setIsPlaying(true);

    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          finishIntro();
        });
      }
    }

    fallbackTimerRef.current = setTimeout(() => {
      finishIntro();
    }, 6000);
  };

  const handleSkip = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) videoRef.current.pause();
    finishIntro();
  };

  // ဖုန်းဆိုလျှင် hero.mp4 (9:16)၊ Laptop ဆိုလျှင် hero-desktop.mp4 (16:9) ကို ပြပါမည်
  const videoSrc = isMobile ? "/hero.mp4#t=0.01" : "/hero-desktop.mp4#t=0.01";

  return (
    <section
      id="hero"
      onClick={!isPlaying && !hasEnded ? handleStartVideo : undefined}
      className={`relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[#ECE5D8] px-4 pb-10 text-center ${
        !isPlaying && !hasEnded ? "cursor-pointer" : ""
      }`}
    >
      {/* ၁။ ဖုန်းနှင့် Laptop အလိုက် အသီးသီး Screen အပြည့် (object-cover) ပြမည့် ဗီဒီယို */}
      <video
        key={videoSrc}
        ref={videoRef}
        src={videoSrc}
        muted
        playsInline
        preload="auto"
        onEnded={finishIntro}
        className="absolute inset-0 z-0 h-full w-full object-cover object-center"
      />

      {/* ၂။ Animated Tap to Open ခလုတ် */}
      {!isPlaying && !hasEnded && (
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.94 }}
          animate={{ opacity: 1, y: [0, -5, 0], scale: 1 }}
          transition={{
            opacity: { duration: 0.9, delay: 0.2 },
            scale: { duration: 0.9, delay: 0.2 },
            y: {
              duration: 2.8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.1,
            },
          }}
          className="pointer-events-none relative z-10 mt-36 flex flex-col items-center justify-center rounded-full border border-[#D8C7A8] bg-[#FAF6EE]/92 px-7 py-3 text-center shadow-[0_10px_30px_rgba(42,33,28,0.18)] backdrop-blur-sm sm:mt-64 sm:px-8 sm:py-3.5"
        >
          <span
            style={{
              fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
            }}
            className="text-2xl leading-none text-[#2A211C] sm:text-3xl"
          >
            You&apos;re invited
          </span>
          <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.24em] text-[#7D6B56]">
            {language === "my" ? "ဖွင့်ရန် နှိပ်ပါ" : "TAP TO OPEN"}
          </span>
        </motion.div>
      )}

      {/* ၃။ ဗီဒီယိုပြီးမှ ပေါ်လာမည့် စုံတွဲအမည် (အလယ်တည့်တည့်) */}
      {hasEnded && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: LUXURY_EASE }}
          className="relative z-10 mx-auto flex max-w-xl flex-col items-center justify-center text-center"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#2A211C] drop-shadow-[0_1px_10px_rgba(255,253,249,0.95)] sm:text-xs">
            {t("Wedding invitation of", "မင်္ဂလာဖိတ်စာ")}
          </p>
          <h1
            style={{
              fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
              textShadow: "0 2px 16px rgba(255, 253, 249, 0.98)",
            }}
            className="mt-3 text-5xl font-normal leading-tight text-[#1E3B2F] sm:text-6xl md:text-7xl"
          >
            Aung Phyo Kyaw
          </h1>
          <span
            style={{
              fontFamily: "'Pinyon Script', cursive",
              textShadow: "0 2px 14px rgba(255, 253, 249, 0.98)",
            }}
            className="my-1 text-3xl text-[#6E5A47] sm:text-4xl"
          >
            &amp;
          </span>
          <h1
            style={{
              fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
              textShadow: "0 2px 16px rgba(255, 253, 249, 0.98)",
            }}
            className="text-5xl font-normal leading-tight text-[#1E3B2F] sm:text-6xl md:text-7xl"
          >
            Su Thandar
          </h1>
        </motion.div>
      )}

      {/* ၄။ SKIP ခလုတ် */}
      {isPlaying && !hasEnded && (
        <button
          type="button"
          onClick={handleSkip}
          className="absolute right-6 bottom-6 z-20 rounded-full border border-[#D8C7A8]/80 bg-[#FAF6EE]/85 px-5 py-2 text-[10px] font-medium uppercase tracking-[0.28em] text-[#3E352C] shadow-sm backdrop-blur-sm transition hover:bg-white"
        >
          SKIP
        </button>
      )}

      {/* ၅။ SCROLL Cue */}
      {hasEnded && (
        <motion.a
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
          href="#countdown"
          className="absolute bottom-8 z-10 mx-auto flex flex-col items-center gap-2 text-[#FAF6EE] drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)] transition hover:opacity-80"
        >
          <span className="text-[9px] font-medium uppercase tracking-[0.34em]">
            {t("SCROLL", "အောက်သို့")}
          </span>
          <span className="h-7 w-[1px] bg-[#FAF6EE]/85" />
        </motion.a>
      )}
    </section>
  );
}
