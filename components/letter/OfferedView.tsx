"use client";

import * as m from "framer-motion/m";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { DriftingPetals } from "@/components/illustrations/DriftingPetals";
import { Lotus } from "@/components/illustrations/Lotus";
import { primaryButton, textButton } from "@/components/ui/button";
import type { Letter } from "@/lib/draft-store";
import { downloadLetter } from "@/lib/letter-download";
import { pathFor, type Locale } from "@/lib/routes";
import type { Verse } from "@/lib/verses";
import type { LetterContent } from "./LetterExperience";
import { VerseForReflection } from "./VerseForReflection";

interface OfferedViewProps {
  locale: Locale;
  content: LetterContent;
  letter: Letter;
  verse: Verse;
  onWriteAnother: () => void;
}

const arriving = (delay: number) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 1.1, ease: [0.22, 0.61, 0.36, 1] as const },
});

export function OfferedView({ locale, content, letter, verse, onWriteAnother }: OfferedViewProps) {
  const { offered, radhe } = content;
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => headingRef.current?.focus({ preventScroll: true }), []);

  return (
    <div className="relative px-5 pb-24 text-center sm:px-10">
      <DriftingPetals />
      <section className="relative mx-auto flex max-w-3xl flex-col items-center pt-8 pb-20 sm:pt-14 sm:pb-28">
        <m.div {...arriving(0)}>
          <Lotus className="w-44 sm:w-52" />
        </m.div>
        <m.div {...arriving(0.35)}>
          <h1 ref={headingRef} tabIndex={-1} className="mt-8 text-title outline-none">
            {offered.message}
          </h1>
          <p className="mt-5 text-lg text-ink-soft">{offered.blessing}</p>
          <p lang="hi" className="mt-6 font-display text-2xl text-krishna-deep">
            {radhe}
          </p>
        </m.div>
        <m.div {...arriving(0.8)} className="flex flex-col items-center">
          <div className="mt-10 flex flex-col items-center gap-x-8 gap-y-3 sm:flex-row">
            <button type="button" onClick={onWriteAnother} className={primaryButton}>
              {offered.another}
            </button>
            <Link href={pathFor(locale)} className={textButton}>
              {offered.home}
            </Link>
          </div>
          <p className="mt-10 max-w-[54ch] text-sm text-ink-soft">{offered.note}</p>
          <button
            type="button"
            onClick={() => void downloadLetter(letter, locale, content)}
            className={`text-sm ${textButton}`}
          >
            {offered.keep}
          </button>
        </m.div>
      </section>

      <VerseForReflection locale={locale} content={offered} verse={verse} />
    </div>
  );
}
