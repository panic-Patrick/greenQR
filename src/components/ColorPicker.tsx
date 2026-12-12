import { Palette } from 'lucide-react';
import { useId, useState } from 'react';
import { HexColorPicker } from 'react-colorful';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Field, FieldLabel } from '@/components/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { isValidHexColor } from '@/utils/validation';

const swatches = [
  { name: 'black', color: '#000000' },
  { name: 'white', color: '#FFFFFF' },
  { name: 'primary-600', color: '#008939' },
  { name: 'secondary-600', color: '#005437' },
  { name: 'grashalm-600', color: '#8ABD24' },
  { name: 'himmel-600', color: '#0BA1DD' },
  { name: 'neutral-600', color: '#F5F1E9' },
  { name: 'sun-600', color: '#FFF17A' },
];

const swatchClass = 'rounded border-2 border-input outline-none focus-visible:ring-3 focus-visible:ring-ring/50';

interface ColorPickerProps {
  color: string;
  onChange: (color: string) => void;
  label: string;
}

export const ColorPicker = ({ color, onChange, label }: ColorPickerProps) => {
  const { t } = useTranslation();
  const id = useId();
  // Zwischenstand beim Tippen; beim Verlassen gilt wieder die letzte gültige Farbe
  const [draft, setDraft] = useState<string | null>(null);
  const inputValue = draft ?? color;
  const triggerLabel = `${label}: ${t('form.selectColor')}`;

  const handleInputChange = (value: string) => {
    setDraft(value);
    if (isValidHexColor(value)) {
      onChange(value);
    }
  };

  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Popover>
        <div className="flex gap-2">
          <InputGroup className="h-12">
            <InputGroupInput
              id={id}
              value={inputValue}
              onChange={(e) => handleInputChange(e.target.value)}
              onBlur={() => setDraft(null)}
              placeholder={t('form.colorPlaceholder')}
              aria-invalid={!isValidHexColor(inputValue)}
              className="h-full px-4 md:text-base"
            />
            <InputGroupAddon align="inline-end" className="pr-3">
              <PopoverTrigger
                aria-label={triggerLabel}
                className={cn(swatchClass, 'size-6')}
                style={{ backgroundColor: color }}
              />
            </InputGroupAddon>
          </InputGroup>
          <PopoverTrigger render={<Button variant="outline" className="size-12" />} aria-label={triggerLabel}>
            <Palette className="size-5" aria-hidden="true" />
          </PopoverTrigger>
        </div>
        <PopoverContent side="top" align="end" className="w-auto gap-4 p-4">
          <PopoverTitle>{t('form.selectColor')}</PopoverTitle>
          <div className="flex max-w-50 flex-wrap gap-2">
            {swatches.map((swatch) => {
              const isActive = color.toLowerCase() === swatch.color.toLowerCase();
              return (
                <button
                  key={swatch.name}
                  type="button"
                  onClick={() => onChange(swatch.color)}
                  aria-label={swatch.name}
                  aria-pressed={isActive}
                  className={cn(swatchClass, 'size-7', isActive && 'border-ring')}
                  style={{ backgroundColor: swatch.color }}
                />
              );
            })}
          </div>
          <HexColorPicker color={color} onChange={onChange} />
        </PopoverContent>
      </Popover>
    </Field>
  );
};
