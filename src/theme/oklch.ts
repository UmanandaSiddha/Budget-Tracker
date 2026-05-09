import { formatHex, oklch as okFn } from 'culori';

const cache = new Map<string, string>();

export function oklchToHex(l: number, c: number, h: number): string {
  const key = `${l}|${c}|${h}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const hex = formatHex(okFn({ mode: 'oklch', l, c, h })) ?? '#000000';
  cache.set(key, hex);
  return hex;
}
