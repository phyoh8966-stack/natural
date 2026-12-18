"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface MusicPlayerProps {
  songTitle?: string;
  active?: boolean;
}

// Copyright-free Romantic Wedding Piano Chord Progression (C - G - Am - F arpeggio)
const CHORDS: number[][] = [
  [261.63, 329.63, 392.0, 523.25], // C major
  [196.0, 246.94, 293.66, 392.0],  // G major
  [220.0, 261.63, 329.63, 440.0],  // A minor
  [174.61, 220.0, 261.63, 349.23], // F major
];

const FLOATING_NOTES = [
  { symbol: "♪", x: -6, delay: 0, duration: 2.2 },
  { symbol: "♫", x: 10, delay: 0.7, duration: 2.5 },
  { symbol: "♪", x: 22, delay: 1.4, duration: 2.1 },
];

export function MusicPlayer({
  songTitle = "PIANO",
  active = false,
}: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeKey, setActiveKey] = useState<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const loopTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const stepRef = useRef(0);

  const playNote = (freq: number) => {
    const ctx = audioCtxRef.current;
    if (!ctx || ctx.state !== "running") return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.14, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 1.85);
  };

  const ensureAudioContext = async () => {
    if (typeof window === "undefined") return null;

    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      audioCtxRef.current = new AudioCtx();
    }

    if (audioCtxRef.current.state === "suspended") {
      try {
        await audioCtxRef.current.resume();
      } catch {
        // Ignore resume errors before user interaction
      }
    }

    return audioCtxRef.current;
  };

  const startMusic = async () => {
    const ctx = await ensureAudioContext();
    if (!ctx) return;

    if (loopTimerRef.current) return;

    setIsPlaying(true);

    const playStep = () => {
      const chordIndex = Math.floor(stepRef.current / 4) % CHORDS.length;
      const noteIndex = stepRef.current % 4;
      const freq = CHORDS[chordIndex][noteIndex];
      playNote(freq);
      setActiveKey(noteIndex % 6);
      stepRef.current += 1;
    };

    playStep();
    loopTimerRef.current = setInterval(playStep, 650);
  };

  const stopMusic = () => {
    if (loopTimerRef.current) {
      clearInterval(loopTimerRef.current);
      loopTimerRef.current = null;
    }
    setActiveKey(null);
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopMusic();
    } else {
      startMusic();
    }
  };

  useEffect(() => {
    const unlockOnClick = () => {
      if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume().catch(() => {});
      }
    };

    window.addEventListener("click", unlockOnClick, { once: true });
    window.addEventListener("touchstart", unlockOnClick, { once: true });

    const handlePlayEvent = () => startMusic();
    window.addEventListener("play-wedding-music", handlePlayEvent);

    return () => {
      window.removeEventListener("click", unlockOnClick);
      window.removeEventListener("touchstart", unlockOnClick);
      window.removeEventListener("play-wedding-music", handlePlayEvent);
      stopMusic();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (active && !isPlaying) {
      startMusic();
    }
  }, [active]);

  const whiteKeys = [0, 1, 2, 3, 4, 5];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-4 right-4 z-50 flex items-center gap-2 sm:bottom-5 sm:right-5"
    >
      {/* Compact Label Pill with Equalizer Dot */}
      <motion.button
        type="button"
        onClick={togglePlay}
        whileTap={{ scale: 0.96 }}
        className="flex items-center gap-1.5 rounded-full border border-[#D8C7A8] bg-[#FAF6EE]/92 px-3 py-1.5 text-[8px] font-medium uppercase tracking-[0.18em] text-[#3E2E22] shadow-[0_4px_14px_rgba(62,46,34,0.1)] backdrop-blur-sm transition hover:bg-[#FAF6EE] sm:text-[9px]"
      >
        {isPlaying && (
          <span className="flex h-2.5 items-end gap-[1.5px]">
            {[0, 0.2, 0.4].map((delay, i) => (
              <motion.span
                key={i}
                animate={{ height: ["30%", "100%", "40%"] }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  repeatType: "reverse",
                  delay,
                }}
                className="w-[1.5px] rounded-full bg-[#9C7E4F]"
              />
            ))}
          </span>
        )}

        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isPlaying ? "playing" : "paused"}
            initial={{ opacity: 0, y: 2 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -2 }}
            transition={{ duration: 0.2 }}
            className="whitespace-nowrap"
          >
            {isPlaying ? songTitle : "MUSIC"}
          </motion.span>
        </AnimatePresence>
      </motion.button>

      {/* Miniature Piano Widget + Floating Music Icons */}
      <div className="relative">
        {/* Floating music notes visible only when playing */}
        <AnimatePresence>
          {isPlaying && (
            <div className="pointer-events-none absolute -top-2 left-2 z-30 h-10 w-10">
              {FLOATING_NOTES.map((note, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, y: 8, x: note.x, scale: 0.7 }}
                  animate={{
                    opacity: [0, 1, 1, 0],
                    y: [8, -14, -26, -34],
                    x: [note.x, note.x - 4, note.x + 4, note.x],
                    scale: [0.7, 1, 0.95, 0.75],
                  }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: note.duration,
                    repeat: Infinity,
                    delay: note.delay,
                    ease: "easeOut",
                  }}
                  className="absolute bottom-0 left-0 text-xs font-semibold text-[#9C7E4F] drop-shadow-[0_1px_2px_rgba(255,255,255,0.85)]"
                >
                  {note.symbol}
                </motion.span>
              ))}
            </div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={togglePlay}
          aria-label={
            isPlaying ? "Close piano and stop music" : "Open piano and play music"
          }
          className="relative flex h-10 w-12 flex-col items-center justify-end overflow-hidden rounded-lg border border-[#8C7148] bg-[#3E2E22] p-1 shadow-[0_6px_18px_rgba(42,33,28,0.25)] transition hover:scale-105 active:scale-95"
        >
          <motion.div
            initial={false}
            animate={{
              rotateX: isPlaying ? -65 : 0,
              y: isPlaying ? -13 : 0,
            }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "top center" }}
            className="absolute inset-x-1 top-1 z-20 flex h-6 items-center justify-center rounded-t-md border border-[#9C7E4F]/60 bg-gradient-to-b from-[#4E3A2B] to-[#36271C] shadow-md"
          >
            <span className="h-[1px] w-5 bg-[#D8C7A8]/55" />
          </motion.div>

          <div className="relative z-10 flex h-5 w-full items-end gap-[1px] rounded-b-sm bg-[#2A1E16] p-[1px]">
            {whiteKeys.map((keyIdx) => {
              const isPressed = isPlaying && activeKey === keyIdx;
              return (
                <motion.div
                  key={keyIdx}
                  animate={{
                    y: isPressed ? 1.5 : 0,
                    backgroundColor: isPressed ? "#E8D5B5" : "#FAF6EE",
                  }}
                  transition={{ duration: 0.12 }}
                  className="relative h-full flex-1 rounded-b-[1.5px]"
                >
                  {(keyIdx === 0 ||
                    keyIdx === 1 ||
                    keyIdx === 3 ||
                    keyIdx === 4) && (
                    <div className="absolute -right-[2px] top-0 z-10 h-3 w-[3px] rounded-b-[1px] bg-[#241A13]" />
                  )}
                </motion.div>
              );
            })}
          </div>
        </button>
      </div>
    </motion.div>
  );
}
