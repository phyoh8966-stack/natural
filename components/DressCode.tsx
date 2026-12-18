"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "./LanguageContext";

const looks = [
  {
    name: "Champagne Gold",
    myanmar: "ရှန်ပိန်ရွှေရောင်",
    color: "#c5a873",
    image: "/dress-1.png",
    tip: "Soft golden tones for a little glow.",
    tipMy: "ရွှေရောင်နုနုလေးဖြင့် တောက်ပစေပါ။",
  },
  {
    name: "Midnight Black",
    myanmar: "ညသန်းခေါင် အနက်ရောင်",
    color: "#292622",
    image: "/dress-2.png",
    tip: "A timeless, polished evening classic.",
    tipMy: "အချိန်မရွေး ခေတ်မီလှပသော ညနေခင်းဝတ်စုံ။",
  },
];

export function DressCode() {
  const [selected, setSelected] = useState(0);
  const { language, t } = useLanguage();
  const look = looks[selected];

  return (
    <section className="section-shell dress-section" id="dress-code">
      <div className="section-inner" style={{ textAlign: "center" }}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="eyebrow">
            {t("An evening in the garden", "ဥယျာဉ်ထဲက ညနေခင်း")}
          </p>
          <h2 className="section-title">
            {t("Dress", "ဝတ်စားဆင်ယင်မှု")} <em>{t("code", "အရောင်")}</em>
          </h2>
          <p className="dress-description">
            {t(
              "Wear your best look in these colours. Tap a palette to find your evening inspiration.",
              "ဖော်ပြပါအရောင်များဖြင့် အလှဆုံးဝတ်ဆင်ပါ။ အရောင်တစ်ခုကိုနှိပ်ပြီး သင့်စတိုင်ကို ရွေးချယ်ပါ။"
            )}
          </p>
        </motion.div>

        <div
          className="dress-grid"
          style={{
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 340px))",
            justifyContent: "center",
          }}
        >
          {looks.map((item, index) => (
            <motion.button
              type="button"
              key={item.name}
              className={`dress-card${selected === index ? " selected" : ""}`}
              onClick={() => setSelected(index)}
              aria-pressed={selected === index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="mb-4 flex h-64 w-full items-center justify-center sm:h-72">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-auto object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.28)] transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="dress-name">
                {language === "en" ? item.name : item.myanmar}
              </h3>
              <p className="dress-tip">
                {language === "en" ? item.tip : item.tipMy}
              </p>
              <span className="dress-swatches">
                <i className="swatch" style={{ background: item.color }} />
              </span>
            </motion.button>
          ))}
        </div>

        <p
          className={`dress-picked${language === "my" ? " burmese" : ""}`}
          aria-live="polite"
        >
          {t(
            `Selected palette: ${look.name}`,
            `ရွေးချယ်ထားသောအရောင်: ${look.myanmar}`
          )}
        </p>
      </div>
    </section>
  );
}