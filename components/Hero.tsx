"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "./LanguageContext";

interface HeroProps {
  isRevealed?: boolean;
  onOpen?: () => void;
  onTextReady?: () => void;
}

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({ isRevealed = false, onOpen, onTextReady }: HeroProps) {
  const { language, t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isMobile, setIsMobile] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasEnded, setHasEnded] = useState(isRevealed);
  const hasOpenedRef = useRef(isRevealed);
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // စာသား animation အားလုံး ပြီးသွားမှ Scroll ဖွင့်ပေးမည်
  useEffect(() => {
    if (!hasEnded) return;
    const scrollTimer = setTimeout(() => {
      setShowScroll(true);
      if (onTextReady) onTextReady();
    }, 4800); // စာသားအားလုံးပေါ်ပြီးချိန် (~4.8s)

    return () => clearTimeout(scrollTimer);
  }, [hasEnded, onTextReady]);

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
    }, 9000);
  };

  const handleSkip = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) videoRef.current.pause();
    finishIntro();
  };

  const videoSrc = isMobile ? "/hero.mp4" : "/hero-desktop-1.mp4";
  const coverSrc = isMobile ? "/close.png" : "/cover-desktop.jpg";

  return (
    <section
      id="hero"
      onClick={!isPlaying && !hasEnded ? handleStartVideo : undefined}
      className={`relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[#ECE5D8] px-4 pb-10 text-center ${
        !isPlaying && !hasEnded ? "cursor-pointer" : ""
      }`}
    >
      {/* 1. Background video (ဖုန်းမှာ logo လုံးဝမပေါ်အောင် scale-[1.18] တိုးထားပါသည်) */}
      <video
        key={videoSrc}
        ref={videoRef}
        src={videoSrc}
        muted
        playsInline
        preload="auto"
        onEnded={finishIntro}
        className="absolute inset-0 z-0 h-full w-full scale-[1.18] object-cover object-center md:scale-[1.10]"
      />

      {/* 2. Closed-envelope cover shown before tapping (Mobile: close.png, Desktop: cover-desktop.jpg) */}
      {!isPlaying && !hasEnded && coverSrc && (
        <img
          src={coverSrc}
          alt="Wedding Invitation Envelope"
          className="absolute inset-0 z-[1] h-full w-full scale-[1.18] object-cover object-center md:scale-[1.10]"
        />
      )}

      {/* 3. Tap to Open button */}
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

      {/* 4. Couple names (Handwriting / Typewriter Reveal Animation) */}
      {hasEnded && (
        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center justify-center px-6 py-6 text-center md:px-10 md:py-8">
          <motion.p
            initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0 }}
            animate={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.1, ease: "easeInOut" }}
            className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#7A634A] sm:text-xs"
          >
            {t("WEDDING INVITATION OF", "မင်္ဂလာဖိတ်ကြားလွှာ")}
          </motion.p>

          <motion.h1
            initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0.4 }}
            animate={{ clipPath: "inset(0 -10% 0 0)", opacity: 1 }}
            transition={{ duration: 1.9, delay: 0.6, ease: [0.4, 0, 0.2, 1] }}
            style={{
              fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
              textShadow: "0 2px 16px rgba(255, 255, 255, 0.75)",
            }}
            className="mt-4 whitespace-nowrap px-4 text-[42px] font-normal leading-tight text-[#3E2E22] sm:text-5xl md:text-[66px]"
          >
            Aung Phyo Kyaw
          </motion.h1>

          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 2.1, ease: LUXURY_EASE }}
            style={{
              fontFamily: "'Pinyon Script', cursive",
            }}
            className="my-1 text-2xl text-[#9C7E4F] sm:text-3xl md:text-[36px]"
          >
            &amp;
          </motion.span>

          <motion.h1
            initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0.4 }}
            animate={{ clipPath: "inset(0 -10% 0 0)", opacity: 1 }}
            transition={{ duration: 1.7, delay: 2.5, ease: [0.4, 0, 0.2, 1] }}
            style={{
              fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
              textShadow: "0 2px 16px rgba(255, 255, 255, 0.75)",
            }}
            className="whitespace-nowrap px-4 text-[42px] font-normal leading-tight text-[#3E2E22] sm:text-5xl md:text-[66px]"
          >
            Su Thandar
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1.0, delay: 3.9, ease: LUXURY_EASE }}
            className="mt-5 h-[1px] w-24 origin-center bg-gradient-to-r from-transparent via-[#9C7E4F]/75 to-transparent"
          />
        </div>
      )}

      {/* 5. SKIP button */}
      {isPlaying && !hasEnded && (
        <button
          type="button"
          onClick={handleSkip}
          className="absolute right-6 bottom-6 z-20 rounded-full border border-[#D8C7A8]/80 bg-[#FAF6EE]/85 px-5 py-2 text-[10px] font-medium uppercase tracking-[0.28em] text-[#3E352C] shadow-sm backdrop-blur-sm transition hover:bg-white"
        >
          SKIP
        </button>
      )}

      {/* 6. SCROLL cue (စာသားအားလုံးပေါ်ပြီးမှ ပြမည်) */}
      {showScroll && (
        <motion.a
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: [0, 5, 0] }}
          transition={{
            opacity: { duration: 0.8 },
            y: {
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.8,
            },
          }}
          href="#countdown"
          className="absolute bottom-8 z-10 mx-auto flex flex-col items-center gap-2 text-[#6B5743] transition hover:opacity-75"
        >
          <span className="text-[9px] font-medium uppercase tracking-[0.34em]">
            {t("SCROLL", "အောက်သို့")}
          </span>
          <span className="h-7 w-[1px] bg-[#9C7E4F]/85" />
        </motion.a>
      )}
    </section>
  );
}
