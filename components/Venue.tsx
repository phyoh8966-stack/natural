"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Car,
  Check,
  Compass,
  Copy,
  ExternalLink,
  MapPin,
  Navigation,
} from "lucide-react";
import { useLanguage } from "./LanguageContext";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Lotte+Hotel+Yangon+Crystal+Ballroom";
const GOOGLE_MAPS_EMBED =
  "https://www.google.com/maps?q=Lotte+Hotel+Yangon&output=embed";
const QR_CODE_URL = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&color=1E3B2F&bgcolor=FFFDF9&data=${encodeURIComponent(
  GOOGLE_MAPS_URL
)}`;

const ADDRESS_EN =
  "No. 82, Sin Phyu Shin Avenue, Pyay Road, 6½ Mile, Hlaing Township, Yangon, Myanmar.";
const ADDRESS_MY =
  "အမှတ်(၈၂)၊ ဆင်ဖြူရှင်ရိပ်သာ၊ ပြည်လမ်း၊ ၆ မိုင်ခွဲ၊ လှိုင်မြို့နယ်၊ ရန်ကုန်မြို့။";

export function Venue() {
  const { language, t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(
        `Lotte Hotel Yangon (Crystal Ballroom), ${ADDRESS_EN}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="venue"
      className="relative overflow-hidden bg-[#FAF6EE] px-4 pt-10 pb-24 sm:px-6 sm:pb-28"
    >
      {/* Subtle Ambient Gold Glow */}
      <div
        style={{
          background:
            "radial-gradient(circle at 50% 40%, rgba(198,162,90,0.14) 0%, rgba(250,246,238,0) 70%)",
        }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* =========================================================
            TOP ROW: ARCHED HOTEL PHOTO + VENUE DETAILS
           ========================================================= */}
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[0.95fr_1.05fr] md:gap-12">
          {/* Left: Arched Venue Photo */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: LUXURY_EASE }}
            className="mx-auto w-full max-w-[380px]"
          >
            <div className="rounded-t-[190px] rounded-b-[16px] border-2 border-[#C6A25A]/80 bg-[#FFFDF9] p-2.5 shadow-[0_22px_54px_rgba(30,59,47,0.13)]">
              <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-t-[180px] rounded-b-[10px] bg-[#E8DFCE]">
                <img
                  src="/venue.jpg"
                  alt="Lotte Hotel Yangon"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.src.endsWith("/lotte-hotel.jpg")) {
                      target.src = "/lotte-hotel.jpg";
                    }
                  }}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E3B2F]/75 via-[#1E3B2F]/20 to-transparent px-4 pt-12 pb-4 text-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A25A]/75 bg-[#1E3B2F]/85 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.26em] text-[#FAF6EE] backdrop-blur-xs">
                    <MapPin size={10} className="text-[#E5C675]" />
                    YANGON · MYANMAR
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Venue Info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, delay: 0.12, ease: LUXURY_EASE }}
            className="text-center md:text-left"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.36em] text-[#8E6E35] sm:text-xs">
              {t("A BEAUTIFUL SETTING", "မင်္ဂလာအခမ်းအနား ကျင်းပမည့်နေရာ")}
            </p>

            <h2
              style={{
                fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
              }}
              className="mt-2 text-5xl font-normal leading-tight text-[#1E3B2F] sm:text-6xl"
            >
              The Venue
            </h2>

            <div className="mx-auto my-4 h-[1px] w-16 bg-[#C6A25A]/75 md:mx-0" />

            <h3 className="font-serif text-2xl font-semibold tracking-[0.14em] text-[#1E3B2F] sm:text-3xl">
              LOTTE HOTEL YANGON
            </h3>

            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.28em] text-[#8E6E35]">
              CRYSTAL BALLROOM
            </p>

            <p className="mt-4 font-serif text-xs leading-relaxed text-[#4A3F35] sm:text-sm">
              {ADDRESS_EN}
            </p>
            <p className="font-myanmar mt-1.5 text-xs leading-relaxed text-[#5C4D3C] sm:text-sm">
              {ADDRESS_MY}
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#C6A25A] bg-[#1E3B2F] px-6 py-2.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#FAF6EE] shadow-[0_10px_24px_rgba(30,59,47,0.22)] transition hover:bg-[#152B22]"
              >
                <Navigation size={13} className="text-[#E5C675]" />
                {t("Start Navigation", "လမ်းညွှန်စတင်မည်")}
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-2 rounded-full border border-[#D8C7A8] bg-[#FFFDF9] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#4A3F35] shadow-2xs transition hover:border-[#C6A25A] hover:text-[#1E3B2F]"
              >
                {copied ? (
                  <>
                    <Check size={13} className="text-[#1E3B2F]" />
                    {t("Address Copied", "လိပ်စာကူးယူပြီး")}
                  </>
                ) : (
                  <>
                    <Copy size={13} className="text-[#8E6E35]" />
                    {t("Copy Address", "လိပ်စာကူးမည်")}
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>

        {/* =========================================================
            BOTTOM ROW: GRAND TOUR GPS ROUTE CARD + LIVE MAP + QR
           ========================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.95, ease: LUXURY_EASE }}
          className="mt-14 overflow-hidden rounded-[28px] border-2 border-[#C6A25A]/80 bg-[#FFFDF9] shadow-[0_24px_60px_rgba(30,59,47,0.13)]"
        >
          {/* GPS Top Bar (British Racing Green Dashboard Header) */}
          <div className="bg-gradient-to-r from-[#172F25] via-[#1E3B2F] to-[#172F25] px-5 py-4 text-[#FAF6EE] sm:px-8 sm:py-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Compass size={15} className="text-[#E5C675]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#E5C675]">
                  {t("GRAND TOUR · GPS ROUTE", "မင်္ဂလာခန်းမ လမ်းညွှန်")}
                </span>
              </div>
              <span className="font-mono text-[10px] tracking-widest text-[#FAF6EE]/80">
                16.8427° N, 96.1355° E
              </span>
            </div>

            {/* Animated Route Progress Bar: START ➔ PYAY ROAD ➔ LOTTE HOTEL */}
            <div className="mt-4 grid grid-cols-[auto_1fr_auto_1fr_auto] items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] sm:gap-3 sm:text-[10px]">
              <span className="rounded-full border border-[#C6A25A]/60 bg-[#14281F] px-2.5 py-1 text-[#FAF6EE]/90">
                {t("START", "စတင်ရာ")}
              </span>

              <div className="relative h-[2px] bg-[#C6A25A]/35">
                <motion.div
                  animate={{ left: ["0%", "88%"] }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute top-1/2 -translate-y-1/2 text-[#E5C675]"
                >
                  <Car size={13} />
                </motion.div>
              </div>

              <span className="hidden rounded-full border border-[#C6A25A]/45 bg-[#14281F]/80 px-3 py-1 text-[#E5C675] sm:inline-block">
                PYAY ROAD (6½ MILE)
              </span>
              <span className="rounded-full border border-[#C6A25A]/45 bg-[#14281F]/80 px-2 py-1 text-[#E5C675] sm:hidden">
                6½ MILE
              </span>

              <div className="h-[2px] border-t border-dashed border-[#C6A25A]/65" />

              <span className="inline-flex items-center gap-1 rounded-full bg-[#C6A25A] px-3 py-1 text-[#14281F]">
                <MapPin size={10} />
                LOTTE HOTEL
              </span>
            </div>
          </div>

          {/* Map Preview + Scan-to-Navigate QR Grid */}
          <div className="grid grid-cols-1 md:grid-cols-[1.65fr_0.85fr]">
            {/* Left: Interactive Live Google Map */}
            <div className="relative min-h-[270px] w-full bg-[#EFE8DA] sm:min-h-[320px]">
              <iframe
                title="Lotte Hotel Yangon Map"
                src={GOOGLE_MAPS_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[270px] w-full border-0 filter-[sepia(14%)_contrast(96%)_saturate(90%)] transition duration-500 hover:filter-none sm:min-h-[320px]"
              />
            </div>

            {/* Right: Navigation QR Code Panel */}
            <div className="flex flex-col items-center justify-center border-t border-[#E5D7BE] bg-gradient-to-b from-[#FFFDF9] to-[#F7F0E2] p-6 text-center md:border-t-0 md:border-l">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8E6E35]">
                {t("SCAN FOR DIRECTIONS", "ဖုန်းဖြင့် SCAN ဖတ်ပါ")}
              </p>

              <div className="mt-3.5 rounded-2xl border border-[#C6A25A]/75 bg-[#FFFDF9] p-3 shadow-[0_10px_24px_rgba(30,59,47,0.08)]">
                <img
                  src={QR_CODE_URL}
                  alt="Google Maps QR Code for Lotte Hotel Yangon"
                  className="h-32 w-32 object-contain sm:h-36 sm:w-36"
                />
              </div>

              <p
                className={`mt-3 max-w-[210px] text-[#5C4D3C] ${
                  language === "my"
                    ? "font-myanmar text-[11px] leading-relaxed"
                    : "font-serif italic text-xs leading-relaxed"
                }`}
              >
                {t(
                  "Point your phone camera to open Lotte Hotel Yangon directly in Google Maps.",
                  "ဖုန်းကင်မရာဖြင့် Scan ဖတ်ပြီး Google Maps မှတစ်ဆင့် တိုက်ရိုက်လမ်းညွှန်ရယူနိုင်ပါသည်။"
                )}
              </p>

              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#1E3B2F] underline decoration-[#C6A25A] underline-offset-4 transition hover:text-[#8E6E35]"
              >
                {t("Open Full Map", "မြေပုံအပြည့်ဖွင့်မည်")}
                <ExternalLink size={11} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}