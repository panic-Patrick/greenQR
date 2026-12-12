/** Wandelt Text in einen String aus UTF-8-Bytes um (1 Zeichen = 1 Byte). */
export const toUtf8ByteString = (text: string): string =>
  Array.from(new TextEncoder().encode(text), (byte) => String.fromCharCode(byte)).join('');

/**
 * Färbt ein SVG ein. `fill="none"` bleibt erhalten, damit Aussparungen nicht
 * gefüllt werden. Pixelbilder (data-URLs) werden unverändert zurückgegeben.
 */
export const colorizeSvg = (svg: string, color: string): string => {
  if (svg.startsWith('data:')) return svg;

  const recolored = svg.replace(/(\s)fill=(["'])(?!none\2).*?\2/g, `$1fill="${color}"`);
  // Formen ohne eigenes fill erben die Farbe vom Wurzelelement
  return /<svg[^>]*\sfill=/.test(recolored) ? recolored : recolored.replace('<svg', `<svg fill="${color}"`);
};

export const logoToDataUrl = (logo: string): string =>
  logo.startsWith('data:') ? logo : `data:image/svg+xml;base64,${btoa(toUtf8ByteString(logo))}`;
