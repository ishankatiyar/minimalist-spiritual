"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useState } from "react";

/** Off until pressed. The instrument itself is only loaded at that moment. */
export function FluteToggle({ label }: { label: string }) {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    let cancelled = false;
    let stop: (() => void) | undefined;
    void import("@/lib/flute").then(({ playFlute, stopFlute }) => {
      if (cancelled) return;
      playFlute();
      stop = stopFlute;
    });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, [playing]);

  const Icon = playing ? Volume2 : VolumeX;

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={playing}
      title={label}
      onClick={() => setPlaying((on) => !on)}
      className="grid size-11 place-items-center text-ink-soft transition-colors duration-500 hover:text-krishna-deep aria-pressed:text-krishna-deep"
    >
      <Icon size={19} strokeWidth={1.4} />
    </button>
  );
}
