import { type CSSProperties, useEffect, useState } from 'react';
import type { QRBodyShape, QREyeShape } from '@/types/qr';

// Ein QR-Code der Version 1 hat 21 × 21 Module; hier ist jedes 20 px groß.
const SIZE = 21 * 20;

// Ausschnitte: das linke obere Suchmuster (7 Module) bzw. 6 Module aus dem Datenbereich ab Spalte 8, Zeile 7
const CROP: Record<'body' | 'eye', CSSProperties> = {
  eye: { maskSize: '300%', maskPosition: '0 0' },
  body: { maskSize: '350%', maskPosition: `${(8 / 15) * 100}% ${(7 / 15) * 100}%` },
};

interface ShapePreviewProps {
  part: 'body' | 'eye';
  bodyShape: QRBodyShape;
  eyeFrameShape: QREyeShape;
  eyeBallShape: QREyeShape;
}

/** Zeigt einen Ausschnitt eines echten QR-Codes, damit die Vorschau exakt dem Ergebnis entspricht. */
export const ShapePreview = ({ part, bodyShape, eyeFrameShape, eyeBallShape }: ShapePreviewProps) => {
  const [maskUrl, setMaskUrl] = useState<string>();

  useEffect(() => {
    let cancelled = false;
    let url: string | undefined;

    const render = async () => {
      const { default: QRCodeStyling } = await import('qr-code-styling');
      const image = await new QRCodeStyling({
        width: SIZE,
        height: SIZE,
        margin: 0,
        data: 'A',
        type: 'canvas',
        dotsOptions: { type: bodyShape },
        backgroundOptions: { color: 'transparent' },
        cornersSquareOptions: { type: eyeFrameShape },
        cornersDotOptions: { type: eyeBallShape },
        qrOptions: { typeNumber: 1, errorCorrectionLevel: 'H' },
      }).getRawData('png');
      if (cancelled || !(image instanceof Blob)) return;

      url = URL.createObjectURL(image);
      setMaskUrl(url);
    };

    render().catch((error) => console.error('Formvorschau konnte nicht erzeugt werden:', error));

    return () => {
      cancelled = true;
      if (url) URL.revokeObjectURL(url);
    };
  }, [bodyShape, eyeFrameShape, eyeBallShape]);

  // Als Maske eingebunden, damit die Form die Textfarbe der Schaltfläche annimmt
  return (
    <span
      aria-hidden="true"
      className="block size-8"
      style={maskUrl ? { ...CROP[part], maskImage: `url(${maskUrl})`, backgroundColor: 'currentColor' } : undefined}
    />
  );
};
