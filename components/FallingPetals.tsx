"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Petal {
  id: number;
  left: string;
  size: number;
  delay: number;
  duration: number;
  sway: number;
  rotate: number;
  color: string;
}

const PETAL_COLORS = ["#D8C7A8", "#E6D5B8", "#C8B08A", "#F2E9DA"];

export function FallingPetals() {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    const generated: Petal[] = Array.from({ length: 16 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: 10 + Math.random() * 10,
      delay: Math.random() * 8,
      duration: 10 + Math.random() * 8,
      sway: (Math.random() - 0.5) * 90,
      rotate: Math.random() * 360,
      color: PETAL_COLORS[i % PETAL_COLORS.length],
    }));
    setPetals(generated);
  }, []);

  if (petals.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {petals.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: -40, x: 0, rotate: p.rotate, opacity: 0 }}
          animate={{
            y: "110vh",
            x: [0, p.sway, -p.sway * 0.6, p.sway * 0.4],
            rotate: p.rotate + 360,
            opacity: [0, 0.75, 0.75, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            left: p.left,
            width: p.size,
            height: p.size * 1.4,
            backgroundColor: p.color,
            borderRadius: "80% 0 80% 0",
          }}
          className="absolute shadow-sm"
        />
      ))}
    </div>
  );
}
