"use client";
import { InvitationCard } from "@/components/InvitationCard";
import { useEffect, useState } from "react";
import { BlessingMessage } from "@/components/BlessingMessage";
import { Countdown } from "@/components/Countdown";
import { Hero } from "@/components/Hero";
import { LanguageProvider, useLanguage } from "@/components/LanguageContext";
import { LoveNote } from "@/components/LoveNote";
import { MusicPlayer } from "@/components/MusicPlayer";
import { OurStory } from "@/components/OurStory";
import { PhotoAlbum } from "@/components/PhotoAlbum";
import { Rsvp } from "@/components/Rsvp";
import { Venue } from "@/components/Venue";
import { WeddingGift } from "@/components/WeddingGift";
import { Footer } from "@/components/Footer";

function InvitationExperience() {
  const [opened, setOpened] = useState(false);
  const { language } = useLanguage();

  // hero.mp4 မပြီးမချင်း အောက်သို့ Scroll ဆွဲမရအောင် ထိန်းထားမည်
  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  const handleOpenInvitation = () => {
    window.dispatchEvent(new Event("play-wedding-music"));
    setOpened(true);
  };

  return (
    <main lang={language === "my" ? "my" : "en"}>
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Monsieur+La+Doulaise&family=Pinyon+Script&display=swap");
      `}</style>

      {/* hero.mp4 ကို Hero ထဲမှာပဲ ပြပြီး onEnded ဖြစ်မှ handleOpenInvitation ကို ခေါ်မည် */}
      <Hero isRevealed={opened} onOpen={handleOpenInvitation} />

      {opened && (
        <>
          <Countdown />
          <OurStory />
          <InvitationCard />
          <Venue />
          <PhotoAlbum />
          <WeddingGift />
          <Rsvp />
          <BlessingMessage />
          <LoveNote />
          <Footer />
          <MusicPlayer active={opened} />
        </>
      )}
    </main>
  );
}

export default function Home() {
  return (
    <LanguageProvider>
      <InvitationExperience />
    </LanguageProvider>
  );
}
