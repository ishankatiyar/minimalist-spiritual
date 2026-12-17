import { Cormorant_Garamond, DM_Sans, Kalam, Noto_Serif_Devanagari } from "next/font/google";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-cormorant",
});

const body = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });

const devanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-noto-devanagari",
  preload: false,
});

// Kalam is drawn for both Latin and Devanagari, so a letter keeps the same
// hand whichever language it is written in.
const handwriting = Kalam({
  subsets: ["latin", "devanagari"],
  weight: ["300"],
  variable: "--font-kalam",
  preload: false,
});

export const fontVariables = [display, body, devanagari, handwriting]
  .map((font) => font.variable)
  .join(" ");
