"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useState } from "react";
import { playFlute, stopFlute } from "@/lib/flute";

/** Off until pressed. */
export function FluteToggle({ label }: { label: string }) {
  const [playing, setPlaying] = useState(false);

  useEffect(() => stopFlute, []);

  function toggle() {
    if (playing) {
      stopFlute();
      setPlaying(false);
    } else {
      setPlaying(true);
      playFlute().catch(() => setPlaying(false));
    }
  }

  const Icon = playing ? Volume2 : VolumeX;

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={playing}
      title={label}
      onClick={toggle}
      className="grid size-11 place-items-center text-ink-soft transition-colors duration-500 hover:text-krishna-deep aria-pressed:text-krishna-deep"
    >
      <Icon size={19} strokeWidth={1.4} />
    </button>
  );
}
