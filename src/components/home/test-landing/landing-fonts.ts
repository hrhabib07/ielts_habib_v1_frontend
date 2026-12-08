import { Atma, Poppins } from "next/font/google";

/**
 * Poppins carries Latin, Atma carries Bangla. Poppins has no Bengali glyphs, so the stack
 * `Poppins, Atma` renders each script with the right family. Scoped to `.landing-v2`.
 */
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-landing-poppins",
  preload: false,
});

const atma = Atma({
  subsets: ["bengali", "latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-landing-atma",
  preload: false,
});

export const LANDING_FONT_VARIABLES = `${poppins.variable} ${atma.variable}`;
