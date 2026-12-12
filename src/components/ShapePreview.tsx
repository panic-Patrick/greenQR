import { ReactQRCode } from '@lglab/react-qr-code';
import { memo } from 'react';
import type { QRShapes } from '@/types/qr';

// Ausschnitte in Modulen: knapp 6 × 6 aus dem Datenbereich, damit keine Nachbarn
// angeschnitten werden, bzw. das linke obere Suchmuster
const VIEW_BOX = { module: '8.1 7.1 5.8 5.8', outer: '0 0 7 7', inner: '0 0 7 7' };

interface ShapePreviewProps extends QRShapes {
  part: keyof QRShapes;
}

/** Zeigt einen Ausschnitt eines echten QR-Codes, damit die Vorschau exakt dem Ergebnis entspricht. */
export const ShapePreview = memo(({ part, module, outer, inner }: ShapePreviewProps) => (
  <ReactQRCode
    value="A"
    level="H"
    marginSize={0}
    background="transparent"
    dataModulesSettings={{ style: module, color: 'currentColor' }}
    finderPatternOuterSettings={{ style: outer, color: 'currentColor' }}
    finderPatternInnerSettings={{ style: inner, color: 'currentColor' }}
    svgProps={{ viewBox: VIEW_BOX[part], className: 'size-7', role: undefined, 'aria-hidden': true }}
  />
));
ShapePreview.displayName = 'ShapePreview';
