"use client";

import * as m from "framer-motion/m";
import { useEffect, useEffectEvent } from "react";
import { FeatherMark } from "@/components/illustrations/PeacockFeather";
import type { Letter } from "@/lib/draft-store";
import type { Content } from "@/lib/i18n";

/** When each movement begins, in seconds. */
const AT = {
  foldTop: 1.3,
  foldBottom: 1.95,
  envelope: 2.5,
  slide: 3,
  closeFlap: 3.75,
  seal: 4.35,
  feather: 4.4,
  leave: 6.3,
  done: 7,
};

const PANEL = 112;
const ENVELOPE_TOP = 262;
const calm = [0.45, 0.05, 0.25, 1] as const;

interface OfferingCeremonyProps {
  letter: Letter;
  content: Content["letter"];
  onComplete: () => void;
}

export function OfferingCeremony({ letter, content, onComplete }: OfferingCeremonyProps) {
  const complete = useEffectEvent(onComplete);

  useEffect(() => {
    const timer = setTimeout(() => complete(), AT.done * 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-30 grid place-items-center overflow-hidden bg-ivory">
      <p role="status" className="sr-only">
        {content.folding}
      </p>
      <m.div
        aria-hidden="true"
        className="relative h-[470px] w-[300px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 1, 0], y: [0, 0, 0, -18] }}
        transition={{ duration: AT.done, times: [0, 0.06, AT.leave / AT.done, 1], ease: "easeInOut" }}
      >
        <EnvelopeBack />
        <FoldingSheet letter={letter} salutation={content.salutation} />
        <EnvelopeFront />
        <SettlingFeather />
      </m.div>
    </div>
  );
}

/** The letter in thirds. Each panel is a window onto the same sheet of writing. */
function FoldingSheet({ letter, salutation }: { letter: Letter; salutation: string }) {
  const window = (index: number) => (
    <div className="paper absolute inset-0 overflow-hidden backface-hidden">
      <div
        className="absolute inset-x-6 h-[336px] overflow-hidden pt-5 font-hand text-[10px] leading-[18px] whitespace-pre-wrap [overflow-wrap:anywhere]"
        style={{ top: -index * PANEL }}
      >
        {letter.title && <p className="font-display text-sm">{letter.title}</p>}
        <p className="text-xs">{salutation}</p>
        {letter.body.slice(0, 900)}
      </div>
    </div>
  );
  const back = (
    <div className="paper absolute inset-0 border-y border-beige backface-hidden [transform:rotateX(180deg)]" />
  );
  const panel = "absolute inset-x-0 transform-3d";

  return (
    <m.div
      className="absolute top-0 left-[14px] z-10 w-[272px] drop-shadow-[0_2px_5px_rgb(65_75_69/0.16)]"
      style={{ height: PANEL * 3 }}
      animate={{ y: ENVELOPE_TOP + 24 - PANEL }}
      transition={{ delay: AT.slide, duration: 0.8, ease: calm }}
    >
      <div className={panel} style={{ top: PANEL, height: PANEL }}>
        {window(1)}
      </div>
      <m.div
        className={panel}
        style={{ top: 0, height: PANEL, originY: 1, transformPerspective: 900 }}
        animate={{ rotateX: -180 }}
        transition={{ delay: AT.foldTop, duration: 0.8, ease: calm }}
      >
        {window(0)}
        {back}
      </m.div>
      <m.div
        className={panel}
        style={{ top: PANEL * 2, height: PANEL, originY: 0, transformPerspective: 900 }}
        animate={{ rotateX: 180 }}
        transition={{ delay: AT.foldBottom, duration: 0.8, ease: calm }}
      >
        {window(2)}
        {back}
      </m.div>
    </m.div>
  );
}

const envelopeFade = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { delay: AT.envelope, duration: 0.6 },
};
const envelopeLine = { stroke: "var(--color-krishna)", strokeWidth: 1.1, strokeLinejoin: "round" } as const;

function EnvelopeBack() {
  return (
    <m.div className="absolute inset-x-0 h-[176px]" style={{ top: ENVELOPE_TOP }} {...envelopeFade}>
      <svg viewBox="0 0 300 176" className="size-full overflow-visible">
        <path d="M1 1H299V175H1Z" fill="var(--color-beige)" {...envelopeLine} />
      </svg>
    </m.div>
  );
}

function EnvelopeFront() {
  return (
    <>
      <m.svg
        viewBox="0 0 300 176"
        className="absolute inset-x-0 z-20 h-[176px] w-full overflow-visible"
        style={{ top: ENVELOPE_TOP }}
        {...envelopeFade}
      >
        <path d="M1 1L150 104L299 1V175H1Z" fill="var(--color-paper)" {...envelopeLine} />
        <path d="M1 175L122 85M299 175L178 85" fill="none" {...envelopeLine} opacity=".5" />
      </m.svg>

      {/* The flap stands open behind the letter, then comes forward over it. */}
      <m.div
        className="absolute inset-x-0 h-[112px]"
        style={{
          top: ENVELOPE_TOP,
          originY: 0,
          transformPerspective: 900,
          animation: `bring-forward 0s ${AT.closeFlap}s forwards`,
        }}
        initial={{ opacity: 0, rotateX: 180 }}
        animate={{ opacity: 1, rotateX: 0 }}
        transition={{
          opacity: envelopeFade.transition,
          rotateX: { delay: AT.closeFlap, duration: 0.8, ease: calm },
        }}
      >
        <svg viewBox="0 0 300 112" className="size-full overflow-visible">
          <path d="M1 1H299L156 107Q150 111 144 107Z" fill="var(--color-ivory)" {...envelopeLine} />
        </svg>
      </m.div>

      <m.svg
        viewBox="-20 -20 40 40"
        className="absolute left-1/2 z-40 -ml-[22px] size-11"
        style={{ top: ENVELOPE_TOP + 84 }}
        initial={{ opacity: 0, scale: 1.35 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: AT.seal, duration: 0.5, ease: calm }}
      >
        <path
          d="M0 -18C7 -19 14 -15 17 -8C20 -1 18 8 12 14C6 19 -5 19 -12 14C-18 9 -19 -1 -16 -8C-13 -15 -7 -17 0 -18Z"
          fill="var(--color-gold)"
        />
        <circle r="12.500" fill="none" stroke="var(--color-paper)" strokeWidth=".8" opacity=".7" />
        <path
          d="M0 8C-4 4 -4 -3 0 -8C4 -3 4 4 0 8ZM0 8C-6 7 -9 3 -9 -2C-5 -2 -2 2 0 8ZM0 8C6 7 9 3 9 -2C5 -2 2 2 0 8Z"
          fill="none"
          stroke="var(--color-paper)"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </m.svg>
    </>
  );
}

function SettlingFeather() {
  return (
    <m.svg
      viewBox="-74 -368 148 374"
      className="absolute top-[222px] left-[176px] z-50 h-[210px] w-auto"
      initial={{ opacity: 0, x: 70, y: -230, rotate: -14 }}
      animate={{ opacity: [0, 1, 1, 1], x: [70, -8, 26, 0], y: [-230, -120, -44, 0], rotate: [-14, 34, 10, 24] }}
      transition={{ delay: AT.feather, duration: 1.7, ease: "easeOut", times: [0, 0.35, 0.7, 1] }}
    >
      <FeatherMark />
    </m.svg>
  );
}
