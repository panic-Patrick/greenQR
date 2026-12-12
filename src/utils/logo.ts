import type { IconDefinition } from '@fortawesome/free-solid-svg-icons';
import type { Logo } from '@/types/qr';

/**
 * Färbt ein SVG ein. `fill="none"` bleibt erhalten, damit Aussparungen nicht
 * gefüllt werden.
 */
const colorizeSvg = (svg: string, color: string): string => {
  const recolored = svg.replace(/(\s)fill=(["'])(?!none\2).*?\2/g, `$1fill="${color}"`);
  // Formen ohne eigenes fill erben die Farbe vom Wurzelelement
  return /<svg[^>]*\sfill=/.test(recolored) ? recolored : recolored.replace('<svg', `<svg fill="${color}"`);
};

/** Macht aus einem Logo eine data-URL; SVGs werden dabei eingefärbt. */
export const logoToDataUrl = (source: string, color: string): string =>
  source.startsWith('data:')
    ? source
    : `data:image/svg+xml;charset=utf-8,${encodeURIComponent(colorizeSvg(source, color))}`;

/** Liest eine Bilddatei samt Maßen ein; schlägt fehl, wenn der Browser sie nicht darstellen kann. */
export const readLogo = async (file: File): Promise<Logo> => {
  const source =
    file.type === 'image/svg+xml'
      ? await file.text()
      : await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = () => reject(reader.error);
          reader.readAsDataURL(file);
        });

  const image = new Image();
  image.src = logoToDataUrl(source, '#000000');
  await image.decode();
  // SVGs ohne eigene Maße melden in manchen Browsern 0
  return { source, width: image.naturalWidth || 1, height: image.naturalHeight || 1 };
};

/** Maße und Pfade eines Font-Awesome-Icons. */
export const iconShape = ({ icon: [width, height, , , path] }: IconDefinition) => ({
  width,
  height,
  paths: Array.isArray(path) ? path : [path],
});

export const iconToLogo = (icon: IconDefinition): Logo => {
  const { width, height, paths } = iconShape(icon);
  const shapes = paths.map((d) => `<path d="${d}"/>`).join('');
  const source = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">${shapes}</svg>`;
  return { source, width, height };
};
