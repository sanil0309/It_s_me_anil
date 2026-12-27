import localFont from "next/font/local";

export const oxanium = localFont({
  src: "../fonts/oxanium-latin-wght-normal.woff2",
  variable: "--font-oxanium",
  weight: "200 800",
  display: "swap",
});
export const hanken = localFont({
  src: "../fonts/hanken-grotesk-latin-wght-normal.woff2",
  variable: "--font-hanken",
  weight: "100 900",
  display: "swap",
});
export const jetbrains = localFont({
  src: "../fonts/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-jetbrains",
  weight: "100 800",
  display: "swap",
  preload: false,
});
