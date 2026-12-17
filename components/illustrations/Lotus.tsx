/** Back petals first, so the front ones overlap them. [rotation, height, width] */
const petals = [
  [-74, 78, 15],
  [74, 78, 15],
  [-56, 88, 18],
  [56, 88, 18],
  [-19, 100, 20],
  [19, 100, 20],
  [-38, 90, 20],
  [38, 90, 20],
  [0, 96, 22],
] as const;

const petal = (height: number, width: number) =>
  `M0 0C${-width} ${-height * 0.28} ${-width * 1.15} ${-height * 0.66} 0 ${-height}C${width * 1.15} ${-height * 0.66} ${width} ${-height * 0.28} 0 0Z`;

const vein = (height: number) => `M0 ${-height * 0.16}V${-height * 0.5}`;

/** Drawn with the base of the flower at the origin, about 200 wide and 100 tall. */
export function LotusMark({ strokeWidth = 1.2 }: { strokeWidth?: number }) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}>
      {petals.map(([rotation, height, width]) => (
        <g key={rotation} transform={`rotate(${rotation})`}>
          <path d={petal(height, width)} fill="var(--color-ivory)" stroke="var(--color-krishna)" />
          <path d={vein(height)} stroke="var(--color-sage)" fill="none" />
        </g>
      ))}
    </g>
  );
}

export function Lotus({ className }: { className?: string }) {
  return (
    <svg viewBox="-112 -106 224 140" className={className} aria-hidden="true" fill="none">
      <LotusMark />
      <g stroke="var(--color-sage)" strokeLinecap="round" strokeWidth="1.2">
        <path d="M-92 12C-50 20 50 20 92 12" />
        <path d="M-54 25H-14M4 26H58" opacity=".7" />
      </g>
    </svg>
  );
}
