"use client";

import { motion } from "framer-motion";

const butterflies = [
  { side: "left", top: "18%", delay: 0, rotate: -18, size: 54 },
  { side: "right", top: "34%", delay: 1.8, rotate: 20, size: 48 },
  { side: "left", top: "64%", delay: 0.9, rotate: 14, size: 44 },
  { side: "right", top: "79%", delay: 2.6, rotate: -14, size: 56 },
];

export function BotanicalAmbience() {
  return (
    <div className="botanical-ambience pointer-events-none" aria-hidden="true">
      {butterflies.map((bf) => (
        <motion.svg
          key={`${bf.side}-${bf.top}`}
          className={`ambient-leaf ambient-${bf.side}`}
          style={{ top: bf.top, width: bf.size, height: bf.size, rotate: bf.rotate }}
          viewBox="0 0 100 100"
          fill="none"
          initial={{ y: 0, rotate: bf.rotate }}
          animate={{
            y: [0, -18, 8, 0],
            x: bf.side === "left" ? [0, 12, -4, 0] : [0, -12, 4, 0],
            rotate: [bf.rotate, bf.rotate + 10, bf.rotate - 6, bf.rotate],
          }}
          transition={{
            duration: 11,
            delay: bf.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {/* Left Wing */}
          <motion.g
            style={{ transformOrigin: "48px 50px" }}
            animate={{ scaleX: [1, 0.35, 1] }}
            transition={{ duration: 0.55, repeat: Infinity, ease: "easeInOut" }}
          >
            <path
              d="M48 48 C34 16, 4 12, 8 42 C10 56, 30 56, 48 52 Z"
              fill="#D4AF37"
              fillOpacity="0.22"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M48 53 C30 56, 12 68, 22 86 C30 96, 44 80, 48 60 Z"
              fill="#D4AF37"
              fillOpacity="0.16"
              stroke="currentColor"
              strokeWidth="1"
            />
          </motion.g>

          {/* Right Wing */}
          <motion.g
            style={{ transformOrigin: "52px 50px" }}
            animate={{ scaleX: [1, 0.35, 1] }}
            transition={{ duration: 0.55, repeat: Infinity, ease: "easeInOut" }}
          >
            <path
              d="M52 48 C66 16, 96 12, 92 42 C90 56, 70 56, 52 52 Z"
              fill="#D4AF37"
              fillOpacity="0.22"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M52 53 C70 56, 88 68, 78 86 C70 96, 56 80, 52 60 Z"
              fill="#D4AF37"
              fillOpacity="0.16"
              stroke="currentColor"
              strokeWidth="1"
            />
          </motion.g>

          {/* Body & Antennae */}
          <rect x="48.8" y="34" width="2.4" height="32" rx="1.2" fill="currentColor" />
          <path
            d="M49 35 Q43 24 39 22 M51 35 Q57 24 61 22"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </motion.svg>
      ))}
    </div>
  );
}