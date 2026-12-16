import localFont from "next/font/local";

/** Italiana, auto-hébergée (sous-ensemble latin, SIL OFL 1.1 — voir src/fonts/Italiana-OFL.txt). */
export const italiana = localFont({
  src: "../fonts/Italiana-Regular.woff2",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-display",
});
