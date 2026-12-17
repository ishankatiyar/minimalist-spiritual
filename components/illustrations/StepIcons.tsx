import type { ReactNode } from "react";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className="size-14 shrink-0 sm:size-16"
      aria-hidden="true"
      fill="none"
      stroke="var(--color-krishna-deep)"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

/** A lit diya. */
export const HeartIcon = () => (
  <Icon>
    <path d="M32 9C25 18 23.500 23 25.500 28C27 32 37 32 38.500 28C40.500 23 39 18 32 9Z" />
    <path d="M32 19C29.500 23 29.500 26 32 28.500C34.500 26 34.500 23 32 19Z" stroke="var(--color-gold)" />
    <path d="M9 36C20 39 44 39 55 36C53 48 44 54 32 54C20 54 11 48 9 36Z" />
    <path d="M18 43C26 46 38 46 46 43" stroke="var(--color-sage)" />
    <path d="M32 31.500V37" />
  </Icon>
);

/** A quill over a half-written page. */
export const WriteIcon = () => (
  <Icon>
    <path d="M36 12H13V54H47V38" />
    <path d="M20 24H30M20 31H27M20 38H25" stroke="var(--color-sage)" />
    <path d="M30 45C33 33 40 18 55 9C56 22 50 34 36 38" />
    <path d="M30 45C35 34 42 24 49 17" />
    <path d="M30 45L28 49" stroke="var(--color-gold)" />
  </Icon>
);

/** An envelope resting on a lotus. */
export const OfferIcon = () => (
  <Icon>
    <path d="M16 10H48V33H16Z" />
    <path d="M16 10L32 24L48 10" />
    <circle cx="32" cy="24" r="2.600" fill="var(--color-ivory)" stroke="var(--color-gold)" />
    <path d="M32 55C25 50 24 43 32 36C40 43 39 50 32 55Z" fill="var(--color-ivory)" />
    <path d="M26.500 48C20 48 16 44 15 38C20 37 24.500 39 27 42M37.500 48C44 48 48 44 49 38C44 37 39.500 39 37 42" />
    <path d="M32 55C22 56 12 53 8 45C11 43.500 14 43.500 17 44.500M32 55C42 56 52 53 56 45C53 43.500 50 43.500 47 44.500" stroke="var(--color-sage)" />
  </Icon>
);
