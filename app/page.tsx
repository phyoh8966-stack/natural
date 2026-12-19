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
import { FallingPetals } from "@/components/FallingPetals";


function InvitationExperience({
  opened,
  canScroll,
  onOpen,
  onTextReady,
}: {
  opened: boolean;
  canScroll: boolean;
  onOpen: () => void;
  onTextReady: () => void;
}) {
  const { language } = useLanguage();

  // စာသား animation တွေ မပြီးမချင်း အောက်သို့ Scroll ဆွဲမရအောင် (html + body နှစ်ခုလုံး) ထိန်းထားမည်
  useEffect(() => {
    if (!canScroll) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    }

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    };
  }, [canScroll]);

  return (
    <main lang={language === "my" ? "my" : "en"}>
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Monsieur+La+Doulaise&family=Pinyon+Script&display=swap");
      `}</style>

      <Hero isRevealed={opened} onOpen={onOpen} onTextReady={onTextReady} />

      {opened && (
        <>
          <FallingPetals />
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
  const [opened, setOpened] = useState(false);
  const [canScroll, setCanScroll] = useState(false);

  const handleOpenInvitation = () => {
    window.dispatchEvent(new Event("play-wedding-music"));
    setOpened(true);
  };

  return (
    <LanguageProvider showSwitcher={opened}>
      <InvitationExperience
        opened={opened}
        canScroll={canScroll}
        onOpen={handleOpenInvitation}
        onTextReady={() => setCanScroll(true)}
      />
    </LanguageProvider>
  );
}
