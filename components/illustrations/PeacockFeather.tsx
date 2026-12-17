const STEM = 300;
const ROWS = 40;

const r = (value: number) => Math.round(value * 10) / 10;

/** The stem bows gently to the left between the quill and the eye. */
const stemX = (y: number) => Math.sin((-y / STEM) * Math.PI) * -13;

/**
 * Fine barbs. Their tips trace a long oval around the eye, and each one starts
 * a little lower on the stem, so the feather closes softly at the top.
 */
const barbs = Array.from({ length: ROWS }, (_, row) => {
  // -1 at the base to 1 at the crown: even steps at first, closer together at the top.
  const step = (row / (ROWS - 1)) * 2 - 1;
  const height = 0.995 * (step < 0 ? step : Math.sin((step * Math.PI) / 2));
  const tipX = 60 * (1 - height ** 2) ** 0.45;
  const tipY = -248 - 114 * height;
  const baseY = Math.max(-STEM, tipY + 16 + 42 * Math.min(1, tipX / 50));
  return [-1, 1].map((side) => {
    const x = stemX(baseY);
    return `M${r(x)} ${r(baseY)}Q${r(x + side * tipX * 0.7)} ${r(baseY - (baseY - tipY) * 0.25)} ${r(side * tipX)} ${r(tipY)}`;
  });
})
  .flat()
  .join("");

const stem = `M0 0C-8 -70 -24 -190 0 ${-STEM}`;

/** Drawn with the tip of the quill at the origin, about 370 units tall. */
export function FeatherMark() {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={barbs} stroke="var(--color-sage)" strokeWidth="1" />
      <path d={stem} stroke="var(--color-krishna)" strokeWidth="1.6" />
      <g transform={`translate(0 ${-STEM})`}>
        <path
          d="M0 34C-30 22 -36 -12 -22 -34C-14 -47 -5 -52 0 -58C5 -52 14 -47 22 -34C36 -12 30 22 0 34Z"
          fill="var(--color-ivory)"
          stroke="var(--color-sage)"
          strokeWidth="1.2"
        />
        <path
          d="M0 26C-22 17 -27 -8 -17 -24C-11 -33 -5 -36 0 -41C5 -36 11 -33 17 -24C27 -8 22 17 0 26Z"
          fill="color-mix(in srgb, var(--color-gold) 38%, var(--color-ivory))"
          stroke="var(--color-gold)"
          strokeWidth="1"
        />
        <ellipse cy="-3" rx="13.5" ry="18" fill="var(--color-sage)" />
        <path
          d="M0 11C-9 8 -12 -2 -8 -10C-5 -15 -1.5 -13 0 -8C1.5 -13 5 -15 8 -10C12 -2 9 8 0 11Z"
          fill="var(--color-krishna-deep)"
        />
      </g>
    </g>
  );
}

export function PeacockFeather({ className }: { className?: string }) {
  return (
    <svg viewBox="-74 -368 148 374" className={className} aria-hidden="true">
      <FeatherMark />
    </svg>
  );
}

/** The same feather reduced to a few strokes, for small sizes. */
export function FeatherGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 40" className={className} aria-hidden="true" fill="none" strokeLinecap="round">
      <path d="M9 39C10 32 11.5 27 12 21" stroke="var(--color-krishna-deep)" strokeWidth="1.2" />
      <path
        d="M10.9 29C7 27.500 5 25 4 22M10.500 33C8 32 6 30.500 5 28.500M11.200 29C15 27.500 17.500 25 19 22M10.600 33C13.500 32 15.500 30.500 17 28.500"
        stroke="var(--color-sage)"
      />
      <path
        d="M12 22C5.500 20 3.500 12.500 7 7.500C8.800 4.800 11 3.500 12 1.500C13 3.500 15.200 4.800 17 7.500C20.500 12.500 18.500 20 12 22Z"
        stroke="var(--color-krishna-deep)"
        strokeWidth="1.1"
      />
      <ellipse cx="12" cy="13.500" rx="4.400" ry="5.600" fill="var(--color-gold)" opacity=".55" />
      <path
        d="M12 17.500C9.500 16.500 8.800 13.800 9.900 11.800C10.700 10.500 11.600 11 12 12.300C12.400 11 13.300 10.500 14.100 11.800C15.200 13.800 14.500 16.500 12 17.500Z"
        fill="var(--color-krishna-deep)"
      />
    </svg>
  );
}
