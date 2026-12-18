"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { draftStore, type Letter } from "@/lib/draft-store";
import type { Content } from "@/lib/i18n";
import { countOffering } from "@/lib/offering-counter";
import type { Locale } from "@/lib/routes";
import { verses, type Verse } from "@/lib/verses";
import { LetterDesk } from "./LetterDesk";
import { OfferedView } from "./OfferedView";
import { OfferingCeremony } from "./OfferingCeremony";

export type LetterContent = Pick<Content, "letter" | "offered" | "radhe">;

type Stage =
  | { name: "writing" }
  | { name: "folding"; letter: Letter; verse: Verse }
  | { name: "offered"; letter: Letter; verse: Verse };

export function LetterExperience({ locale, content }: { locale: Locale; content: LetterContent }) {
  const [stage, setStage] = useState<Stage>({ name: "writing" });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (stage.name !== "writing") window.scrollTo(0, 0);
  }, [stage.name]);

  // The draft is only cleared once the ceremony is over, so closing the page
  // half way through never loses a letter.
  function finish(letter: Letter, verse: Verse) {
    draftStore.clear();
    setStage({ name: "offered", letter, verse });
  }

  function offer(letter: Letter) {
    const verse = verses[Math.floor(Math.random() * verses.length)];
    countOffering();
    if (reducedMotion) finish(letter, verse);
    else setStage({ name: "folding", letter, verse });
  }

  switch (stage.name) {
    case "writing":
      return <LetterDesk locale={locale} content={content.letter} onOffer={offer} />;
    case "folding":
      return (
        <OfferingCeremony
          letter={stage.letter}
          content={content.letter}
          onComplete={() => finish(stage.letter, stage.verse)}
        />
      );
    case "offered":
      return (
        <OfferedView
          locale={locale}
          content={content}
          letter={stage.letter}
          verse={stage.verse}
          onWriteAnother={() => setStage({ name: "writing" })}
        />
      );
  }
}
