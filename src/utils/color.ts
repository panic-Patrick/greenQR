import type { QRColors } from '@/types/qr';

/** Relative Leuchtdichte nach WCAG: 0 = Schwarz, 1 = Weiß. */
const luminance = (hex: string): number => {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/**
 * Prüft, ob sich Code und Hintergrund zu ähnlich sind. Heller Code auf dunklem Grund ist
 * erlaubt; ein Verlauf darf aber nicht von heller zu dunkler als der Hintergrund wechseln.
 */
export const isHardToScan = ({ fill, code, gradientEnd, background }: QRColors): boolean => {
  const ratios = (fill === 'solid' ? [code] : [code, gradientEnd]).map(
    (color) => (luminance(background) + 0.05) / (luminance(color) + 0.05),
  );
  return !ratios.every((ratio) => ratio >= 3) && !ratios.every((ratio) => ratio <= 1 / 3);
};
