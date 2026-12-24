/** Tiny color helpers (no deps) used to derive palettes from the brand color. */
const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));

function toRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

const toHex = ([r, g, b]: number[]) => '#' + [r, g, b].map((v) => clamp(v).toString(16).padStart(2, '0')).join('');

/** Mix `color` toward `target` by `amount` (0 → color, 1 → target). */
export function mix(color: string, target: string, amount: number) {
  const a = toRgb(color);
  const b = toRgb(target);
  return toHex(a.map((v, i) => v + (b[i] - v) * amount));
}

export const lighten = (c: string, amount: number) => mix(c, '#FFFFFF', amount);
export const darken = (c: string, amount: number) => mix(c, '#000000', amount);

/** Relative luminance (WCAG). */
export function luminance(hex: string) {
  const [r, g, b] = toRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Best readable text color (black/white) on top of `bg`. */
export const onColor = (bg: string) => (luminance(bg) > 0.4 ? '#111111' : '#FFFFFF');

/** Add alpha to a hex color: withAlpha('#4F46E5', 0.12) */
export const withAlpha = (hex: string, alpha: number) =>
  hex + clamp(alpha * 255).toString(16).padStart(2, '0');
