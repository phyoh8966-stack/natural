"use client";

import { motion } from "framer-motion";
import { useLanguage } from "./LanguageContext";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export function Footer() {
  const { language, t } = useLanguage();

  return (
    <footer className="relative overflow-hidden bg-[#FAF6EE] pt-16 text-center sm:pt-20">
      {/* Top Text Block ("See you there" + Couple Names + Date) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: LUXURY_EASE }}
        className="relative z-20 mx-auto max-w-xl px-4 pb-6 sm:pb-10"
      >
        <h2
          style={{
            fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
          }}
          className="text-5xl font-normal leading-tight text-[#8E6E35] sm:text-6xl"
        >
          See you there
        </h2>

        {/* Ornamental Gold Divider */}
        <div className="mx-auto my-3.5 flex max-w-[160px] items-center justify-center gap-3">
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C6A25A]" />
          <span className="text-[10px] text-[#C6A25A]">✦</span>
          <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C6A25A]" />
        </div>

        <p
          style={{
            fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
          }}
          className="mt-2 text-3xl text-[#1E3B2F] sm:text-4xl"
        >
          Dithar &amp; NAY YI
        </p>

        <p
          className={`mt-2 text-[#5C4D3C] ${
            language === "my"
              ? "font-myanmar text-xs sm:text-sm"
              : "font-serif italic text-xs sm:text-sm"
          }`}
        >
          {t(
            "Thank you for celebrating with us",
            "ကျွန်တော်တို့နှင့်အတူ ဂုဏ်ပြုဆင်နွှဲပေးသည့်အတွက် ကျေးဇူးတင်ပါသည်"
          )}
        </p>

        <p className="mt-2.5 text-[10px] font-semibold uppercase tracking-[0.34em] text-[#7D6B56]">
          SUNDAY · 03 JANUARY 2027
        </p>

        <div className="mx-auto mt-4 flex max-w-[90px] items-center justify-center gap-2 opacity-75">
          <span className="h-[1px] flex-1 bg-[#C6A25A]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#1E3B2F]" />
          <span className="h-[1px] flex-1 bg-[#C6A25A]" />
        </div>
      </motion.div>

      {/* Panoramic Scenic Artwork with Seamless Top Cream Fade */}
      <div className="relative -mt-4 w-full sm:-mt-8">
        {/* Top Gradient Overlay so the image blends invisibly into #FAF6EE */}
        <div
          style={{
            background:
              "linear-gradient(to bottom, #FAF6EE 0%, rgba(250,246,238,0.85) 22%, rgba(250,246,238,0) 55%)",
          }}
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 sm:h-36"
        />

        <img
          src="/footer-scenic.png"
          alt="Grand Tour Sunset Scenic Road"
          className="block h-[340px] w-full object-cover object-[center_68%] sm:h-[460px] md:h-[560px]"
        />

        {/* Compact Bottom Credit ("DESIGN BY Surprise") */}
        <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#1E3B2F]/70 via-[#1E3B2F]/25 to-transparent px-4 pt-8 pb-3 text-center">
          <p className="text-[8px] font-medium uppercase tracking-[0.34em] text-[#FAF6EE]/85">
            DESIGN BY
          </p>
          <p
            style={{
              fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
            }}
            className="mt-0.5 text-xl leading-none text-[#F3DFAA]"
          >
            Surprise
          </p>
        </div>
      </div>
    </footer>
  );
}