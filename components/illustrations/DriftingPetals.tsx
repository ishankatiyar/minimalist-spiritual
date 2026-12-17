/** [left %, top %, width px, delay s] */
const petals = [
  [58, 4, 13, 0],
  [74, 10, 10, -6],
  [90, 2, 12, -12],
  [44, 14, 9, -16],
] as const;

/** A few kadamba petals on the breeze. Hidden when reduced motion is preferred. */
export function DriftingPetals() {
  return (
    <div className="drifting pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {petals.map(([left, top, width, delay]) => (
        <svg
          key={left}
          viewBox="0 0 20 12"
          className="absolute animate-drift"
          style={{ left: `${left}%`, top: `${top}%`, width, animationDelay: `${delay}s` }}
        >
          <path d="M1 6C5 0 14 0 19 5C14 12 5 12 1 6Z" fill="var(--color-gold)" opacity=".6" />
        </svg>
      ))}
    </div>
  );
}
