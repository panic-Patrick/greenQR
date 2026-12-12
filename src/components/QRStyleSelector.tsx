import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { FieldGroup, FieldLegend, FieldSet } from '@/components/ui/field';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import type { QRBodyShape, QREyeShape } from '@/types/qr';
import { ShapePreview } from './ShapePreview';

const bodyShapes: QRBodyShape[] = ['square', 'dots', 'rounded', 'extra-rounded', 'classy', 'classy-rounded'];
const eyeShapes: QREyeShape[] = ['square', 'dot', 'extra-rounded', 'classy', 'classy-rounded'];

interface ShapeGroupProps<T extends QRBodyShape | QREyeShape> {
  title: string;
  shapes: T[];
  value: T;
  onChange: (shape: T) => void;
  renderPreview: (shape: T) => ReactNode;
}

const ShapeGroup = <T extends QRBodyShape | QREyeShape>({ title, shapes, value, onChange, renderPreview }: ShapeGroupProps<T>) => {
  const { t } = useTranslation();
  const shapeLabel = (shape: QRBodyShape | QREyeShape) => t(`style.shapes.${shape}`);

  return (
    <FieldSet>
      <FieldLegend variant="label">{title}</FieldLegend>
      <ToggleGroup
        variant="outline"
        spacing={0}
        aria-label={title}
        value={[value]}
        onValueChange={([shape]) => shape && onChange(shape as T)}
        className="w-full"
      >
        {shapes.map((shape) => (
          <ToggleGroupItem
            key={shape}
            value={shape}
            title={shapeLabel(shape)}
            aria-label={shapeLabel(shape)}
            className="h-auto flex-1 py-3"
          >
            {renderPreview(shape)}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </FieldSet>
  );
};

interface QRStyleSelectorProps {
  bodyShape: QRBodyShape;
  onBodyShapeChange: (shape: QRBodyShape) => void;
  eyeFrameShape: QREyeShape;
  onEyeFrameShapeChange: (shape: QREyeShape) => void;
  eyeBallShape: QREyeShape;
  onEyeBallShapeChange: (shape: QREyeShape) => void;
}

export const QRStyleSelector = ({
  bodyShape,
  onBodyShapeChange,
  eyeFrameShape,
  onEyeFrameShapeChange,
  eyeBallShape,
  onEyeBallShapeChange,
}: QRStyleSelectorProps) => {
  const { t } = useTranslation();
  const current = { bodyShape, eyeFrameShape, eyeBallShape };

  return (
    <FieldGroup>
      <ShapeGroup
        title={t('style.body')}
        shapes={bodyShapes}
        value={bodyShape}
        onChange={onBodyShapeChange}
        renderPreview={(shape) => <ShapePreview part="body" {...current} bodyShape={shape} />}
      />
      <ShapeGroup
        title={t('style.eyeFrame')}
        shapes={eyeShapes}
        value={eyeFrameShape}
        onChange={onEyeFrameShapeChange}
        renderPreview={(shape) => <ShapePreview part="eye" {...current} eyeFrameShape={shape} />}
      />
      <ShapeGroup
        title={t('style.eyeBall')}
        shapes={eyeShapes}
        value={eyeBallShape}
        onChange={onEyeBallShapeChange}
        renderPreview={(shape) => <ShapePreview part="eye" {...current} eyeBallShape={shape} />}
      />
    </FieldGroup>
  );
};
