"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Copy,
  ExternalLink,
  MapPin,
  Navigation,
  QrCode,
  Sparkles,
  X,
} from "lucide-react";
import { useLanguage } from "./LanguageContext";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Lotte+Hotel+Yangon+Crystal+Ballroom";
const GOOGLE_MAPS_EMBED =
  "https://www.google.com/maps?q=Lotte+Hotel+Yangon&output=embed";
const QR_CODE_URL = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&color=3E2E22&bgcolor=FFFDF9&data=${encodeURIComponent(
  GOOGLE_MAPS_URL
)}`;

const ADDRESS_EN =
  "No. 82, Sin Phyu Shin Avenue, Pyay Road, 6½ Mile, Hlaing Township, Yangon, Myanmar.";
const ADDRESS_MY =
  "အမှတ်(၈၂)၊ ဆင်ဖြူရှင်ရိပ်သာ၊ ပြည်လမ်း၊ ၆ မိုင်ခွဲ၊ လှိုင်မြို့နယ်၊ ရန်ကုန်မြို့။";

export function Venue() {
  const { language, t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [showMapModal, setShowMapModal] = useState(false);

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
      className="relative flex min-h-[85svh] w-full items-center justify-center overflow-hidden bg-[#FAF6EE] px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* 1. Full-Bleed Background Photo (Muted, Softly Blurred & Warm) */}
      <img
        src="/venue.webp"
        alt="Lotte Hotel Yangon"
        onError={(e) => {
          const target = e.currentTarget;
          if (!target.src.endsWith("/venue.jpg")) {
            target.src = "/venue.jpg";
          }
        }}
        className="absolute inset-0 z-0 h-full w-full object-cover object-center opacity-75 blur-[1px] saturate-[0.65] brightness-[1.03]"
      />

      {/* Soft Cream Overlay to Blend Seamlessly with the Theme */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#FAF6EE]/65 via-[#FAF6EE]/45 to-[#FAF6EE]/70" />

      {/* 2. Floating Glassmorphism Venue Card Centered Over Photo */}
      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center">
        {/* Location Badge */}
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
          className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-[#D8C7A8]/80 bg-[#3E2E22]/80 px-4 py-1.5 text-[9px] font-semibold uppercase tracking-[0.28em] text-[#FAF6EE] backdrop-blur-sm sm:text-[10px]"
        >
          <MapPin size={11} className="text-[#E5C675]" />
          YANGON · MYANMAR
        </motion.span>

        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: LUXURY_EASE }}
          className="w-full rounded-3xl border border-[#D8C7A8]/85 bg-[#FAF6EE]/90 px-6 py-9 text-center shadow-[0_24px_60px_rgba(62,46,34,0.16)] backdrop-blur-md sm:px-12 sm:py-12"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.36em] text-[#9C7E4F] sm:text-xs">
            {t("A BEAUTIFUL SETTING", "မင်္ဂလာအခမ်းအနား ကျင်းပမည့်နေရာ")}
          </p>

          <h2
            style={{
              fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
            }}
            className="mt-2 text-5xl font-normal leading-tight text-[#3E2E22] sm:text-6xl"
          >
            The Venue
          </h2>

          {/* Ornamental Divider */}
          <div className="mx-auto my-4 flex max-w-[160px] items-center justify-center gap-3">
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C6A25A]" />
            <Sparkles size={12} className="text-[#9C7E4F]" />
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C6A25A]" />
          </div>

          <h3 className="font-serif text-2xl font-semibold tracking-[0.14em] text-[#3E2E22] sm:text-3xl">
            LOTTE HOTEL YANGON
          </h3>

          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.28em] text-[#9C7E4F]">
            CRYSTAL BALLROOM
          </p>

          <p className="mx-auto mt-4 max-w-lg font-serif text-xs leading-relaxed text-[#4A3F35] sm:text-sm">
            {ADDRESS_EN}
          </p>
          <p className="font-myanmar mx-auto mt-1.5 max-w-lg text-xs leading-relaxed text-[#5C4D3C] sm:text-sm">
            {ADDRESS_MY}
          </p>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#C6A25A] bg-[#3E2E22] px-6 py-2.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#FAF6EE] shadow-[0_10px_24px_rgba(62,46,34,0.22)] transition hover:bg-[#523E2F]"
            >
              <Navigation size={13} className="text-[#E5C675]" />
              {t("Start Navigation", "လမ်းညွှန်စတင်မည်")}
            </a>

            <button
              type="button"
              onClick={() => setShowMapModal(true)}
              className="inline-flex items-center gap-2 rounded-full border border-[#C6A25A] bg-[#FFFDF9]/90 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#3E2E22] shadow-2xs transition hover:bg-[#F3E9D7]"
            >
              <QrCode size={13} className="text-[#9C7E4F]" />
              {t("View Map & QR", "မြေပုံနှင့် QR ကြည့်ရန်")}
            </button>

            <button
              type="button"
              onClick={handleCopyAddress}
              className="inline-flex items-center gap-2 rounded-full border border-[#D8C7A8] bg-[#FFFDF9]/90 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#4A3F35] shadow-2xs transition hover:border-[#C6A25A] hover:text-[#3E2E22]"
            >
              {copied ? (
                <>
                  <Check size={13} className="text-[#3E2E22]" />
                  {t("Copied", "ကူးယူပြီး")}
                </>
              ) : (
                <>
                  <Copy size={13} className="text-[#9C7E4F]" />
                  {t("Copy Address", "လိပ်စာကူးမည်")}
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>

      {/* 3. Popup Modal for Live Map & QR Code */}
      <AnimatePresence>
        {showMapModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowMapModal(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A1E16]/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[#C6A25A]/85 bg-[#FFFDF9] shadow-[0_28px_70px_rgba(26,18,12,0.42)]"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-[#E5D7BE] bg-[#3E2E22] px-5 py-4 text-[#FAF6EE] sm:px-7">
                <div className="flex items-center gap-2">
                  <MapPin size={15} className="text-[#E5C675]" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#E5C675]">
                    {t("LOCATION & DIRECTIONS", "မင်္ဂလာခန်းမ လမ်းညွှန်")}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowMapModal(false)}
                  aria-label="Close map modal"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-[#C6A25A]/60 text-[#FAF6EE] transition hover:bg-[#523E2F]"
                >
                  <X size={14} />
                </button>
              </div>

              {/* Map + QR Grid */}
              <div className="grid grid-cols-1 md:grid-cols-[1.6fr_0.9fr]">
                <div className="relative min-h-[260px] w-full bg-[#EFE8DA] sm:min-h-[340px]">
                  <iframe
                    title="Lotte Hotel Yangon Map"
                    src={GOOGLE_MAPS_EMBED}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full min-h-[260px] w-full border-0 filter-[sepia(14%)_contrast(96%)_saturate(90%)] transition duration-500 hover:filter-none sm:min-h-[340px]"
                  />
                </div>

                <div className="flex flex-col items-center justify-center border-t border-[#E5D7BE] bg-gradient-to-b from-[#FFFDF9] to-[#F7F0E2] p-6 text-center md:border-t-0 md:border-l">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#9C7E4F]">
                    {t("SCAN FOR DIRECTIONS", "ဖုန်းဖြင့် SCAN ဖတ်ပါ")}
                  </p>

                  <div className="mt-3.5 rounded-2xl border border-[#C6A25A]/75 bg-[#FFFDF9] p-3 shadow-[0_10px_24px_rgba(62,46,34,0.08)]">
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
                    className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#3E2E22] underline decoration-[#C6A25A] underline-offset-4 transition hover:text-[#9C7E4F]"
                  >
                    {t("Open Full Map", "မြေပုံအပြည့်ဖွင့်မည်")}
                    <ExternalLink size={11} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
