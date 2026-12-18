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
      video.muted = true; // Keep intro video completely silent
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

  const videoSrc = isMobile ? "/hero.mp4#t=0.01" : "/hero-desktop.mp4#t=0.01";

  return (
    <section
      id="hero"
      onClick={!isPlaying && !hasEnded ? handleStartVideo : undefined}
      className={`relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[#ECE5D8] px-4 pb-10 text-center ${
        !isPlaying && !hasEnded ? "cursor-pointer" : ""
      }`}
    >
      {/* 1. Background video (muted) */}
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

      {/* 2. Tap to Open button */}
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

      {/* 3. Couple names (Luxury Calligraphy Style) */}
      {hasEnded && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: LUXURY_EASE }}
          className="relative z-10 mx-auto flex max-w-xl flex-col items-center justify-center rounded-2xl border border-[#FAF6EE]/35 bg-[#FAF6EE]/15 px-6 py-6 text-center backdrop-blur-[1px] md:px-10 md:py-8"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#FAF6EE] drop-shadow-[0_2px_8px_rgba(20,15,10,0.6)] sm:text-xs">
            {t("WEDDING INVITATION OF", "မင်္ဂလာဖိတ်ကြားလွှာ")}
          </p>

            <h1
            style={{
              fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
              textShadow: "0 2px 12px rgba(20, 15, 10, 0.75), 0 4px 24px rgba(0, 0, 0, 0.45)",
            }}
            className="mt-3 text-[42px] font-normal leading-tight text-[#FAF6EE] sm:text-5xl md:text-[62px]"
          >
            Aung Phyo Kyaw
          </h1>

          <span
            style={{
              fontFamily: "'Pinyon Script', cursive",
              textShadow: "0 2px 10px rgba(20, 15, 10, 0.7)",
            }}
            className="my-0.5 text-2xl text-[#E8D5B5] sm:text-3xl md:text-[34px]"
          >
            &amp;
          </span>

          <h1
            style={{
              fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
              textShadow: "0 2px 12px rgba(20, 15, 10, 0.75), 0 4px 24px rgba(0, 0, 0, 0.45)",
            }}
            className="text-[42px] font-normal leading-tight text-[#FAF6EE] sm:text-5xl md:text-[62px]"
          >
            Su Thandar
          </h1>
        </motion.div>
      )}

      {/* 4. SKIP button */}
      {isPlaying && !hasEnded && (
        <button
          type="button"
          onClick={handleSkip}
          className="absolute right-6 bottom-6 z-20 rounded-full border border-[#D8C7A8]/80 bg-[#FAF6EE]/85 px-5 py-2 text-[10px] font-medium uppercase tracking-[0.28em] text-[#3E352C] shadow-sm backdrop-blur-sm transition hover:bg-white"
        >
          SKIP
        </button>
      )}

      {/* 5. SCROLL cue */}
      {hasEnded && (
        <motion.a
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
          href="#countdown"
          className="absolute bottom-8 z-10 mx-auto flex flex-col items-center gap-2 text-[#FAF6EE] drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)] transition hover:opacity-80"
        >
          <span className="text-[9px] font-medium uppercase tracking-[0.34em]">
            {t("SCROLL", "အောက်သို့")}
          </span>
          <span className="h-7 w-[1px] bg-[#D4AF37]/85" />
        </motion.a>
      )}
    </section>
  );
}
