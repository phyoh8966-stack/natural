"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, Sparkles, Ticket } from "lucide-react";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export function InvitationCard() {
  return (
    <section
      id="invitation"
      className="relative overflow-hidden bg-[#FAF6EE] px-4 pt-6 pb-24 sm:px-6 sm:pb-28"
    >
      {/* Subtle Ambient Gold Glow */}
      <div
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(198,162,90,0.16) 0%, rgba(250,246,238,0) 70%)",
        }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      {/* =========================================================
          LUXURY VIP GRAND TOUR BOARDING PASS / TICKET
         ========================================================= */}
      <motion.div
        initial={{ opacity: 0, y: 34, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.95, ease: LUXURY_EASE }}
        className="relative z-10 mx-auto max-w-2xl"
      >
        {/* Top VIP Pass Header (British Racing Green & Gold Foil) */}
        <div className="relative overflow-hidden rounded-t-[28px] border-x-2 border-t-2 border-[#C6A25A] bg-gradient-to-r from-[#172F25] via-[#1E3B2F] to-[#172F25] px-5 py-5 text-[#FAF6EE] shadow-[0_20px_50px_rgba(30,59,47,0.22)] sm:px-9 sm:py-6">
          {/* Subtle Diagonal Shimmer Pattern */}
          <div
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, rgba(198,162,90,0.06) 0px, rgba(198,162,90,0.06) 2px, transparent 2px, transparent 10px)",
            }}
            className="pointer-events-none absolute inset-0"
          />

          <div className="relative z-10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C6A25A]/75 bg-[#14281F] text-[#E5C675]">
                <Ticket size={15} strokeWidth={1.7} />
              </span>
              <div className="text-left">
                <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#E5C675] sm:text-[10px]">
                  GRAND TOUR TO FOREVER
                </p>
                <p className="font-serif italic text-xs text-[#FAF6EE]/90 sm:text-sm">
                  Official Wedding Reception Pass
                </p>
              </div>
            </div>

            <div className="rounded-full border border-[#C6A25A]/75 bg-[#14281F]/90 px-3.5 py-1 text-right">
              <span className="block text-[9px] font-bold uppercase tracking-[0.26em] text-[#E5C675]">
                VIP · ADMIT
              </span>
              <span className="block font-mono text-[9px] tracking-widest text-[#FAF6EE]/75">
                NO. 03012027
              </span>
            </div>
          </div>
        </div>

        {/* Main Ticket Body */}
        <div className="relative border-x-2 border-[#C6A25A]/85 bg-[#FFFDF9] px-5 pt-8 pb-7 text-center shadow-[0_24px_60px_rgba(42,33,28,0.12)] sm:px-10 sm:pt-10 sm:pb-9">
          {/* Title & Monogram Crest */}
          <div className="flex flex-col items-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#C6A25A] bg-[#FAF6EE] shadow-2xs">
              <span
                style={{
                  fontFamily:
                    "'Pinyon Script', 'Monsieur La Doulaise', cursive",
                }}
                className="text-2xl leading-none text-[#1E3B2F]"
              >
                D&amp;N
              </span>
            </div>

            <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.34em] text-[#8E6E35]">
              TOGETHER WITH OUR FAMILIES
            </p>

            <h2
              style={{
                fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
              }}
              className="mt-1 text-4xl font-normal leading-tight text-[#1E3B2F] sm:text-5xl"
            >
              Wedding Invitation
            </h2>

            <p className="font-myanmar mt-1 text-sm font-semibold tracking-wide text-[#2A211C] sm:text-base">
              မင်္ဂလာဧည့်ခံပွဲ ဖိတ်ကြားလွှာ
            </p>
          </div>

          {/* Ornamental Gold Rule */}
          <div className="mx-auto my-5 flex max-w-xs items-center justify-center gap-3">
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C6A25A]" />
            <Sparkles size={13} className="text-[#8E6E35]" />
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C6A25A]" />
          </div>

          <p className="mx-auto max-w-md font-serif italic text-xs leading-relaxed text-[#5C4D3C] sm:text-sm">
            With joy and gratitude, we cordially invite you to celebrate the
            wedding reception of
          </p>

          {/* Two Family & Couple Panels (Balanced Height & Centered Alignment) */}
          <div className="font-myanmar mt-6 grid grid-cols-1 gap-4 text-center md:grid-cols-2">
            {/* Groom's Side */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E5D7BE] bg-[#FAF6EE]/65 px-4 py-5 text-xs leading-[1.9] text-[#2A211C]">
              <div className="flex flex-col items-center">
                <span className="inline-block rounded-full border border-[#C6A25A]/60 bg-white px-3.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#8E6E35]">
                  THE GROOM
                </span>
              </div>

              <div className="my-3 flex flex-1 flex-col justify-center">
                <p className="text-[#4A3F35]">
                  ရန်ကုန်တိုင်းဒေသကြီး၊ လှည်းကူးမြို့နေ
                </p>
                <p className="mt-0.5 font-semibold text-[#1E3B2F]">
                  (ဦးသူဇော်ဦး(ခ)ဦးဇော်ဇော်)
                </p>
                <p className="text-[11px] text-[#5C4D3C]">
                  (Founder of DTK Transportation Co., Ltd.)
                </p>
                <p className="font-semibold text-[#1E3B2F]">+ ဒေါ်နွဲ့နွဲ့စန်း</p>
                <p className="mt-1 text-[#4A3F35]">
                  တို့၏ &ldquo; သားကြီး &rdquo;
                </p>
                <p className="mt-0.5 text-[11px] text-[#4A3F35]">
                  မခြူးပွင့်ခိုင်{" "}
                  <span className="text-[#6E5A47]">
                    MBA(Mahidol University)
                  </span>{" "}
                  ၏အစ်ကို
                </p>
              </div>

              <div className="flex flex-col justify-center border-t border-[#E2D5BE] pt-3.5 md:min-h-[104px]">
                <p className="text-sm font-bold text-[#1E3B2F]">
                  မောင်ဒီသာကျော်{" "}
                  <span className="text-[11px] font-medium text-[#5C4D3C]">
                    B.E.(Mechanical)
                  </span>
                </p>
                <p className="mt-1 text-[10px] leading-relaxed text-[#5C4D3C]">
                  (Managing Director of DTK Transportation Co., Ltd. &amp;
                  Healing Purified Drinking Water)
                </p>
              </div>
            </div>

            {/* Bride's Side */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E5D7BE] bg-[#FAF6EE]/65 px-4 py-5 text-xs leading-[1.9] text-[#2A211C]">
              <div className="flex flex-col items-center">
                <span className="inline-block rounded-full border border-[#C6A25A]/60 bg-white px-3.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#8E6E35]">
                  THE BRIDE
                </span>
              </div>

              <div className="my-3 flex flex-1 flex-col justify-center">
                <p className="text-[#4A3F35]">
                  မွန်ပြည်နယ်၊ မော်လမြိုင်မြို့နေ
                </p>
                <p className="mt-1 font-semibold text-[#1E3B2F]">
                  ဦးဆန်းမြင့်ထူး + ဒေါ်စန်းစန်းရီ
                </p>
                <p className="mt-0.5 text-[11px] text-[#5C4D3C]">
                  (&ldquo;ထူး&rdquo; မြိတ်၊ ရေချိုငါးပိ၊ ငံပြာရည်လုပ်ငန်း)
                </p>
                <p className="mt-1.5 text-[#4A3F35]">
                  တို့၏ &ldquo; သမီးငယ် &rdquo;
                </p>
              </div>

              <div className="flex flex-col justify-center border-t border-[#E2D5BE] pt-3.5 md:min-h-[104px]">
                <p className="text-sm font-bold text-[#1E3B2F]">
                  ဒေါက်တာနေရီရီထူး
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#5C4D3C]">
                  M.B., B.S (Ygn)
                </p>
              </div>
            </div>
          </div>

          {/* Cordial Invitation Line */}
          <p className="font-myanmar mx-auto mt-6 max-w-lg text-xs leading-[1.95] text-[#3E352C] sm:text-sm">
            တို့၏ &ldquo; မင်္ဂလာဧည့်ခံပွဲ &rdquo; သို့ကြွရောက်ချီးမြှင့်ပေးပါရန်
            နှစ်ဖက်သောမိဘများနှင့် မင်္ဂလာမောင်နှံတို့မှ ခင်မင်လေးစားစွာဖြင့်
            ဖိတ်ကြားအပ်ပါသည်။
          </p>
        </div>

        {/* =========================================================
            PERFORATED TICKET TEAR LINE + CUTOUT NOTCHES
           ========================================================= */}
        <div className="relative flex items-center bg-[#FFFDF9]">
          {/* Left Ticket Punch Cutout */}
          <span className="-ml-3.5 h-7 w-7 shrink-0 rounded-full border-r-2 border-[#C6A25A]/85 bg-[#FAF6EE]" />
          {/* Dashed Perforation Line */}
          <div className="w-full border-t-2 border-dashed border-[#C6A25A]/65" />
          {/* Right Ticket Punch Cutout */}
          <span className="-mr-3.5 h-7 w-7 shrink-0 rounded-full border-l-2 border-[#C6A25A]/85 bg-[#FAF6EE]" />
        </div>

        {/* =========================================================
            BOTTOM BOARDING PASS STUB (DATE · TIME · VENUE)
           ========================================================= */}
        <div className="relative overflow-hidden rounded-b-[28px] border-x-2 border-b-2 border-[#C6A25A]/85 bg-gradient-to-b from-[#FFFDF9] to-[#F7F0E2] px-5 pt-6 pb-8 shadow-[0_28px_64px_rgba(30,59,47,0.14)] sm:px-10 sm:pt-7 sm:pb-9">
          {/* Boarding Pass 3-Column Flight/Event Grid */}
          <div className="grid grid-cols-3 items-center gap-2 rounded-2xl border border-[#DFD0B4] bg-white/90 px-3 py-4 text-center shadow-2xs sm:px-6">
            <div>
              <span className="inline-flex items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#8E6E35]">
                <Calendar size={11} />
                DATE
              </span>
              <p className="mt-1 font-serif text-lg font-bold text-[#1E3B2F] sm:text-2xl">
                03 JAN
              </p>
              <p className="text-[10px] font-medium tracking-[0.2em] text-[#5C4D3C]">
                SUNDAY · 2027
              </p>
            </div>

            <div className="border-x border-[#E5D7BE] px-2">
              <span className="inline-flex items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#8E6E35]">
                <Clock size={11} />
                TIME
              </span>
              <p className="mt-1 font-serif text-base font-bold text-[#1E3B2F] sm:text-xl">
                6 – 9 PM
              </p>
              <p className="font-myanmar text-[10px] text-[#5C4D3C]">
                ညနေ ၆ နာရီမှ ၉ နာရီ
              </p>
            </div>

            <div>
              <span className="inline-flex items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#8E6E35]">
                <MapPin size={11} />
                HALL
              </span>
              <p className="mt-1 font-serif text-sm font-bold text-[#1E3B2F] sm:text-lg">
                CRYSTAL
              </p>
              <p className="text-[10px] font-medium tracking-[0.16em] text-[#5C4D3C]">
                BALLROOM
              </p>
            </div>
          </div>

          {/* Destination Venue Address */}
          <div className="mt-5 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#1E3B2F] sm:text-sm">
              ◆ LOTTE HOTEL YANGON ◆
            </p>
            <p className="mt-1 font-serif text-xs text-[#5C4D3C]">
              No. 82, Sin Phyu Shin Avenue, Pyay Road, 6½ Mile, Hlaing Township,
              Yangon.
            </p>
            <p className="font-myanmar mt-0.5 text-xs text-[#3E352C]">
              အမှတ်(၈၂)၊ ဆင်ဖြူရှင်ရိပ်သာ၊ ပြည်လမ်း၊ ၆ မိုင်ခွဲ၊ လှိုင်မြို့နယ်၊
              ရန်ကုန်မြို့။
            </p>
          </div>

          {/* Decorative Ticket Barcode Footer */}
          <div className="mt-6 flex flex-col items-center justify-center border-t border-[#E2D5BE] pt-4">
            <div className="flex h-6 items-stretch gap-[2px] opacity-65">
              {[2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2, 3, 1, 2, 1, 3, 2].map(
                (w, idx) => (
                  <span
                    key={idx}
                    style={{ width: `${w}px` }}
                    className="bg-[#1E3B2F]"
                  />
                )
              )}
            </div>
            <span className="mt-1.5 font-mono text-[9px] tracking-[0.35em] text-[#8E6E35]">
              DITHAR ♥ NAY YI · 03.01.2027 · YANGON
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}