import { ChevronDown } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { FieldTitle } from '@/components/ui/field';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import type { QRBodyShape, QREyeShape } from '@/types/qr';
import { bodyShapeIcons, eyeBallShapeIcons, eyeFrameShapeIcons } from './shapeIcons';

const bodyShapeLabels: Record<QRBodyShape, string> = {
  square: 'Quadratisch',
  dots: 'Punkte',
  rounded: 'Abgerundet',
  'extra-rounded': 'Extra Rund',
  classy: 'Klassisch',
  'classy-rounded': 'Klassisch Rund',
};

const eyeShapeLabels: Record<QREyeShape, string> = {
  square: 'Quadratisch',
  circle: 'Rund',
  'extra-rounded': 'Extra Rund',
  classy: 'Klassisch',
  'classy-rounded': 'Klassisch Rund',
  dot: 'Punkte',
};

interface ShapeGroupProps<T extends string> {
  title: string;
  labels: Record<T, string>;
  icons: Record<T, ReactNode>;
  value: T;
  onChange: (shape: T) => void;
}

const ShapeGroup = <T extends string>({ title, labels, icons, value, onChange }: ShapeGroupProps<T>) => (
  <div className="space-y-1">
    <FieldTitle>{title}</FieldTitle>
    <ToggleGroup
      aria-label={title}
      value={[value]}
      onValueChange={([shape]) => shape && onChange(shape as T)}
      className="grid w-full grid-cols-6 bg-background p-2"
    >
      {(Object.keys(labels) as T[]).map((id) => (
        <ToggleGroupItem
          key={id}
          value={id}
          title={labels[id]}
          aria-label={labels[id]}
          className="h-auto min-w-0 border-2 border-transparent bg-muted p-1 hover:border-green-600 aria-pressed:border-green-400 aria-pressed:bg-card sm:p-2 [&_svg]:max-w-full [&_svg:not([class*='size-'])]:size-9"
        >
          {icons[id]}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  </div>
);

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
}: QRStyleSelectorProps) => (
  <Collapsible>
    <CollapsibleTrigger render={<Button variant="secondary" className="group h-9 w-full justify-between" />}>
      QR-Code Styling
      <ChevronDown className="transition-transform group-aria-expanded:rotate-180" aria-hidden="true" />
    </CollapsibleTrigger>
    <CollapsibleContent className="space-y-4 pt-4">
      <ShapeGroup
        title="Körperform"
        labels={bodyShapeLabels}
        icons={bodyShapeIcons}
        value={bodyShape}
        onChange={onBodyShapeChange}
      />
      <ShapeGroup
        title="Augenrahmen"
        labels={eyeShapeLabels}
        icons={eyeFrameShapeIcons(bodyShape)}
        value={eyeFrameShape}
        onChange={onEyeFrameShapeChange}
      />
      <ShapeGroup
        title="Augeninneres"
        labels={eyeShapeLabels}
        icons={eyeBallShapeIcons(bodyShape)}
        value={eyeBallShape}
        onChange={onEyeBallShapeChange}
      />
    </CollapsibleContent>
  </Collapsible>
);
