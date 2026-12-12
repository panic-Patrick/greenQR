import { useTranslation } from 'react-i18next';
import { FieldGroup, FieldLegend, FieldSet } from '@/components/ui/field';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import type { QRShapes } from '@/types/qr';
import { ShapePreview } from './ShapePreview';

// Nur Formen, die im Test mit zwei Decodern zuverlässig lesbar waren. Bewusst ausgelassen:
// Raute und Stern (Module), "pinched-square" (Ecken) sowie Raute, Stern, Herz und
// Hashtag (Eckpunkte).
const cornerShapes = [
  'square',
  'rounded-sm',
  'rounded',
  'rounded-lg',
  'circle',
  'inpoint-sm',
  'inpoint',
  'inpoint-lg',
  'outpoint-sm',
  'outpoint',
  'outpoint-lg',
  'leaf-sm',
  'leaf',
  'leaf-lg',
] as const;

const shapes = {
  module: [
    'square',
    'square-sm',
    'pinched-square',
    'rounded',
    'leaf',
    'vertical-line',
    'horizontal-line',
    'circuit-board',
    'circle',
    'heart',
    'hashtag',
  ],
  outer: cornerShapes,
  inner: [...cornerShapes, 'microchip'],
} as const satisfies { [Part in keyof QRShapes]: readonly QRShapes[Part][] };

const parts = ['module', 'outer', 'inner'] as const;

interface QRStyleSelectorProps {
  value: QRShapes;
  onChange: (value: QRShapes) => void;
}

export const QRStyleSelector = ({ value, onChange }: QRStyleSelectorProps) => {
  const { t } = useTranslation();

  return (
    <FieldGroup>
      {parts.map((part) => (
        <FieldSet key={part}>
          <FieldLegend variant="label">{t(`style.${part}`)}</FieldLegend>
          <ToggleGroup
            variant="outline"
            spacing={1}
            aria-label={t(`style.${part}`)}
            value={[value[part]]}
            // Ein Klick auf die aktive Form liefert eine leere Auswahl und wird ignoriert
            onValueChange={([shape]) => shape && onChange({ ...value, [part]: shape })}
            className="grid w-full grid-cols-5 sm:grid-cols-8"
          >
            {shapes[part].map((shape) => (
              <ToggleGroupItem
                key={shape}
                value={shape}
                title={t(`style.shapes.${shape}`)}
                aria-label={t(`style.shapes.${shape}`)}
                className="h-auto py-2"
              >
                <ShapePreview part={part} {...value} {...{ [part]: shape }} />
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </FieldSet>
      ))}
    </FieldGroup>
  );
};
