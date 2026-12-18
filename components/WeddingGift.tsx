"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "./LanguageContext";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

interface KpayAccount {
  id: "bride" | "groom";
  roleEn: string;
  roleMy: string;
  nameEn: string;
  nameMy: string;
  accountNumber: string;
  primaryQr: string;
  fallbackQr: string;
}

const KPAY_ACCOUNTS: KpayAccount[] = [
  {
    id: "bride",
    roleEn: "THE BRIDE",
    roleMy: "သတို့သမီး",
    nameEn: "Dr. Nay Yi Yi Htoo",
    nameMy: "ဒေါက်တာနေရီရီထူး",
    accountNumber: "095323155", // ဒီနေရာမှာ သတို့သမီး KPay ဖုန်းနံပါတ်အစစ် ထည့်ပါ
    primaryQr: "/kpay-bride.jpg",
    fallbackQr: "/kpay-qr.jpg",
  },
  {
    id: "groom",
    roleEn: "THE GROOM",
    roleMy: "သတို့သား",
    nameEn: "Dithar Kyaw",
    nameMy: "ဒီသာကျော်",
    accountNumber: "095393122", // ဒီနေရာမှာ သတို့သား KPay ဖုန်းနံပါတ်အစစ် ထည့်ပါ
    primaryQr: "/kpay-groom.jpg",
    fallbackQr: "/kpay-qr.jpg",
  },
];

export function WeddingGift() {
  const { language, t } = useLanguage();
  const [selectedTab, setSelectedTab] = useState<"bride" | "groom">("bride");
  const [resolvedQrMap, setResolvedQrMap] = useState<Record<string, string>>(
    {}
  );
  const [missingQrMap, setMissingQrMap] = useState<Record<string, boolean>>(
    {}
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  const activeAccount =
    KPAY_ACCOUNTS.find((acc) => acc.id === selectedTab) ?? KPAY_ACCOUNTS[0];

  const currentQrSrc =
    resolvedQrMap[activeAccount.id] || activeAccount.primaryQr;
  const isQrMissing = Boolean(missingQrMap[activeAccount.id]);

  const handleQrError = (account: KpayAccount) => {
    if (
      account.fallbackQr &&
      resolvedQrMap[account.id] !== account.fallbackQr
    ) {
      setResolvedQrMap((prev) => ({
        ...prev,
        [account.id]: account.fallbackQr,
      }));
    } else {
      setMissingQrMap((prev) => ({ ...prev, [account.id]: true }));
    }
  };

  const handleCopyNumber = async (account: KpayAccount) => {
    const cleanNumber = account.accountNumber.replace(/[^0-9+]/g, "");
    const textToCopy = cleanNumber || account.accountNumber;

    try {
      await navigator.clipboard.writeText(textToCopy);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = textToCopy;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopiedId(account.id);
    setTimeout(() => setCopiedId(null), 2200);
  };

  return (
    <section
      id="wedding-gift"
      className="relative overflow-hidden bg-[#FAF6EE] px-4 pt-8 pb-28 sm:px-6 sm:pb-32"
    >
      {/* Subtle Radial Champagne Glow */}
      <div
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(198,162,90,0.14) 0%, rgba(250,246,238,0) 68%)",
        }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      <div className="relative z-10 mx-auto max-w-xl text-center">
        {/* Top Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: LUXURY_EASE }}
          className="text-[10px] font-semibold uppercase tracking-[0.36em] text-[#8E6E35] sm:text-xs"
        >
          {t("A TOKEN OF LOVE", "မင်္ဂလာလက်ဖွဲ့")}
        </motion.p>

        {/* Cursive Title */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.1, ease: LUXURY_EASE }}
          style={{
            fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
          }}
          className="mt-2 text-5xl font-normal leading-tight text-[#1E3B2F] sm:text-6xl"
        >
          Wedding Gift
        </motion.h2>

        {language === "my" && (
          <p className="font-myanmar mt-1 text-sm font-semibold text-[#5C4D3C]">
            မင်္ဂလာအမှတ်တရ လက်ဖွဲ့ပေးပို့ရန်
          </p>
        )}

        {/* Fine Gold Ornamental Divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.2, ease: LUXURY_EASE }}
          className="mx-auto my-5 flex max-w-[200px] items-center justify-center gap-3"
        >
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C6A25A]" />
          <span className="text-xs text-[#8E6E35]">♥</span>
          <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C6A25A]" />
        </motion.div>

        {/* Bilingual Blessing & Gift Note */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, delay: 0.25, ease: LUXURY_EASE }}
          className="mx-auto max-w-md space-y-2.5"
        >
          <p className="font-serif italic text-xs leading-relaxed text-[#4A3F35] sm:text-sm">
            Your presence and prayers at our wedding are the greatest gifts we
            could ask for. Should you wish to honor us with a wedding gift, a
            digital blessing via KBZPay is warmly appreciated.
          </p>
          <p className="font-myanmar text-xs leading-relaxed text-[#5C4D3C]">
            လူကြီးမင်းတို့ ကြွရောက်ချီးမြှင့်ပေးခြင်းသည်ပင် ကျွန်တော်တို့အတွက်
            တန်ဖိုးအရှိဆုံး မင်္ဂလာလက်ဆောင် ဖြစ်ပါသည်။ မင်္ဂလာလက်ဖွဲ့
            ပေးပို့လိုပါက အောက်ပါ KBZPay QR မှတစ်ဆင့် အလွယ်တကူ
            ပေးပို့နိုင်ပါသည်။
          </p>
        </motion.div>

        {/* Main KPay Scan Card */}
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, delay: 0.2, ease: LUXURY_EASE }}
          className="mt-9 rounded-[30px] border border-[#C6A25A]/75 bg-[#FFFDF9]/95 p-3 shadow-[0_22px_54px_rgba(42,33,28,0.11)] backdrop-blur-md sm:p-4"
        >
          <div className="rounded-[22px] border border-[#E5D7BE] px-5 py-7 sm:px-8 sm:py-9">
            {/* Bride / Groom KPay Switcher */}
            <div className="mx-auto inline-flex rounded-full border border-[#D8C7A8] bg-[#FAF6EE] p-1">
              {KPAY_ACCOUNTS.map((acc) => {
                const isActive = acc.id === selectedTab;
                return (
                  <button
                    key={acc.id}
                    type="button"
                    onClick={() => setSelectedTab(acc.id)}
                    className={`rounded-full px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] transition sm:px-5 ${
                      isActive
                        ? "bg-[#1E3B2F] text-[#FAF6EE] shadow-xs"
                        : "text-[#6E5A47] hover:text-[#1E3B2F]"
                    }`}
                  >
                    {t(acc.roleEn, acc.roleMy)}
                  </button>
                );
              })}
            </div>

            {/* KBZPay Header Pill */}
            <div className="mt-6 flex items-center justify-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0054A6]/25 bg-[#0054A6]/8 px-3.5 py-1 text-[11px] font-bold tracking-wider text-[#0054A6]">
                <span className="h-2 w-2 rounded-full bg-[#0054A6]" />
                KBZPay · SCAN TO GIFT
              </span>
            </div>

            {/* QR Code Frame */}
            <div className="mx-auto mt-5 flex flex-col items-center">
              {isQrMissing ? (
                <div className="flex h-56 w-56 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#C6A25A]/70 bg-[#FAF6EE]/80 p-5 text-center sm:h-60 sm:w-60">
                  <span className="text-2xl text-[#8E6E35]">❖</span>
                  <p className="mt-2 font-serif text-xs font-semibold text-[#1E3B2F]">
                    KBZPay QR Code
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#6E5A47]">
                    Save your QR image as{" "}
                    <code className="rounded bg-[#EFE6D5] px-1.5 py-0.5 text-[10px] text-[#1E3B2F]">
                      public/kpay-qr.jpg
                    </code>
                  </p>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsZoomOpen(true)}
                  className="group relative overflow-hidden rounded-2xl border-2 border-[#C6A25A]/80 bg-white p-3 shadow-[0_12px_30px_rgba(42,33,28,0.09)] transition hover:scale-[1.02] focus:outline-none"
                >
                  <img
                    src={currentQrSrc}
                    alt={`${activeAccount.nameEn} KBZPay QR`}
                    onError={() => handleQrError(activeAccount)}
                    className="h-52 w-52 rounded-xl object-contain sm:h-56 sm:w-56"
                  />
                  <span className="mt-2 block text-[9px] font-medium uppercase tracking-[0.24em] text-[#8E6E35] group-hover:text-[#1E3B2F]">
                    {t("TAP QR TO ENLARGE", "QR ပုံကြီးချဲ့ရန် နှိပ်ပါ")}
                  </span>
                </button>
              )}
            </div>

            {/* Recipient Name & Account Details */}
            <div className="mt-6">
              <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-[#8E6E35]">
                {activeAccount.roleEn}
              </p>
              <h3
                style={{
                  fontFamily:
                    "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                }}
                className="mt-1 text-3xl text-[#1E3B2F] sm:text-4xl"
              >
                {activeAccount.nameEn}
              </h3>
              <p className="font-myanmar mt-0.5 text-xs font-semibold text-[#2A211C]">
                {activeAccount.nameMy}
              </p>

              {/* Copyable Account Number */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                <span className="rounded-full border border-[#D8C7A8] bg-[#FAF6EE] px-4 py-1.5 font-mono text-xs font-semibold tracking-wider text-[#2A211C]">
                  {activeAccount.accountNumber}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyNumber(activeAccount)}
                  className="rounded-full border border-[#C6A25A] bg-[#1E3B2F] px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FAF6EE] transition hover:bg-[#162C23] active:scale-95"
                >
                  {copiedId === activeAccount.id
                    ? t("COPIED ✓", "ကူးယူပြီး ✓")
                    : t("COPY", "ကူးယူမည်")}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Fullscreen QR Zoom Modal */}
      <AnimatePresence>
        {isZoomOpen && !isQrMissing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsZoomOpen(false)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#1A1613]/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-sm rounded-3xl border-2 border-[#C6A25A] bg-[#FFFDF9] p-5 text-center shadow-2xl"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#0054A6]">
                KBZPay QR SCAN
              </p>
              <img
                src={currentQrSrc}
                alt={`${activeAccount.nameEn} KBZPay QR Fullscreen`}
                className="mx-auto mt-3 h-72 w-72 rounded-2xl bg-white object-contain p-2 shadow-xs"
              />
              <p className="mt-3 font-serif text-base font-semibold text-[#1E3B2F]">
                {activeAccount.nameEn}
              </p>
              <p className="font-myanmar text-xs text-[#5C4D3C]">
                {activeAccount.nameMy}
              </p>

              <div className="mt-3 flex items-center justify-center gap-2">
                <span className="rounded-full border border-[#D8C7A8] bg-[#FAF6EE] px-3.5 py-1 font-mono text-xs font-semibold text-[#2A211C]">
                  {activeAccount.accountNumber}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyNumber(activeAccount)}
                  className="rounded-full border border-[#C6A25A] bg-[#1E3B2F] px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FAF6EE]"
                >
                  {copiedId === activeAccount.id
                    ? t("COPIED ✓", "ကူးယူပြီး ✓")
                    : t("COPY", "ကူးယူမည်")}
                </button>
              </div>

              <button
                type="button"
                onClick={() => setIsZoomOpen(false)}
                className="mt-4 rounded-full border border-[#D8C7A8] px-6 py-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#4A3F35] hover:bg-[#FAF6EE]"
              >
                {t("CLOSE", "ပိတ်မည်")}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}