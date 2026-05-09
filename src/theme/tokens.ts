import { oklchToHex } from './oklch';

export type AccentKey = 'amber' | 'rust' | 'ink' | 'moss' | 'rose';

export const ACCENTS: Record<AccentKey, { name: string; hue: number; c: number }> = {
  amber: { name: 'Amber', hue: 55, c: 0.13 },
  rust: { name: 'Rust', hue: 30, c: 0.13 },
  ink: { name: 'Ink', hue: 260, c: 0.1 },
  moss: { name: 'Moss', hue: 145, c: 0.1 },
  rose: { name: 'Rose', hue: 10, c: 0.13 },
};

export type Theme = {
  bg: string;
  bgElevated: string;
  bgInset: string;
  panel: string;
  ink: string;
  ink2: string;
  ink3: string;
  hairline: string;
  hairlineSoft: string;
  accent: string;
  accentSoft: string;
  accentInk: string;
  pos: string;
  neg: string;
};

export function buildTheme({ dark, accentKey }: { dark: boolean; accentKey: AccentKey }): Theme {
  const a = ACCENTS[accentKey] ?? ACCENTS.amber;
  const accent = dark ? oklchToHex(0.78, a.c, a.hue) : oklchToHex(0.62, a.c, a.hue);
  const accentSoft = dark
    ? oklchToHex(0.32, a.c * 0.6, a.hue)
    : oklchToHex(0.92, a.c * 0.4, a.hue);
  const accentInk = dark
    ? oklchToHex(0.18, 0.02, a.hue)
    : oklchToHex(0.22, a.c * 0.4, a.hue);

  if (dark) {
    return {
      bg: oklchToHex(0.16, 0.005, 80),
      bgElevated: oklchToHex(0.2, 0.005, 80),
      bgInset: oklchToHex(0.13, 0.005, 80),
      panel: oklchToHex(0.21, 0.006, 80),
      ink: oklchToHex(0.96, 0.005, 80),
      ink2: oklchToHex(0.78, 0.008, 80),
      ink3: oklchToHex(0.55, 0.008, 80),
      hairline: oklchToHex(0.3, 0.006, 80),
      hairlineSoft: oklchToHex(0.24, 0.006, 80),
      accent,
      accentSoft,
      accentInk,
      pos: oklchToHex(0.78, 0.13, 145),
      neg: oklchToHex(0.72, 0.14, 25),
    };
  }
  return {
    bg: oklchToHex(0.975, 0.008, 80),
    bgElevated: oklchToHex(0.985, 0.005, 80),
    bgInset: oklchToHex(0.955, 0.01, 80),
    panel: oklchToHex(1, 0, 0),
    ink: oklchToHex(0.18, 0.012, 80),
    ink2: oklchToHex(0.42, 0.01, 80),
    ink3: oklchToHex(0.62, 0.008, 80),
    hairline: oklchToHex(0.88, 0.01, 80),
    hairlineSoft: oklchToHex(0.93, 0.008, 80),
    accent,
    accentSoft,
    accentInk,
    pos: oklchToHex(0.52, 0.13, 150),
    neg: oklchToHex(0.55, 0.18, 25),
  };
}
