/**
 * Shared game CTA / card chrome used by LevelsHome, guest play, and release surfaces.
 * Keep visual restyles pointed here so buttons and cards stay consistent.
 */

export const GAME_PRIMARY_BTN =
  "flex h-13 w-full items-center justify-center gap-2 rounded-2xl border-b-4 border-primary bg-accent text-base font-extrabold text-accent-foreground transition-all hover:bg-accent/90 active:translate-y-0.5 active:border-b-2 disabled:cursor-not-allowed disabled:opacity-60";

export const GAME_SECONDARY_BTN =
  "flex h-12 w-full items-center justify-center gap-2 rounded-2xl border-2 border-b-4 border-slate-200 bg-white text-base font-bold text-slate-700 transition-all hover:bg-slate-50 active:translate-y-0.5 active:border-b-2 disabled:cursor-not-allowed disabled:opacity-60";

export const GAME_CARD =
  "rounded-[1.75rem] border-2 border-b-[5px] border-slate-200 bg-white shadow-sm";

export const GAME_PAGE =
  "relative isolate min-h-dvh bg-gradient-to-b from-accent/[0.08] via-background to-background";

export const GAME_EYEBROW =
  "text-xs font-black uppercase tracking-[0.16em] text-accent";

export const GAME_INPUT =
  "mt-1 w-full rounded-2xl border-2 border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30";
