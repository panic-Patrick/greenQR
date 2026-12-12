import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Field, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { isValidHexColor } from '@/utils/validation';

const swatches = ['#000000', '#FFFFFF', '#022C22', '#047857', '#10B981', '#1D4ED8', '#7E22CE', '#B91C1C'];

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
  const isInvalid = !isValidHexColor(inputValue);

  const handleInputChange = (value: string) => {
    setDraft(value);
    if (isValidHexColor(value)) {
      onChange(value);
    }
  };

  return (
    <Field data-invalid={isInvalid}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <div className="flex gap-2">
        <Input
          type="color"
          value={color}
          onChange={(e) => onChange(e.target.value)}
          list={`${id}-swatches`}
          aria-label={`${label}: ${t('form.selectColor')}`}
          className="w-12 shrink-0"
        />
        <datalist id={`${id}-swatches`}>
          {swatches.map((swatch) => (
            <option key={swatch} value={swatch} />
          ))}
        </datalist>
        <Input
          id={id}
          value={inputValue}
          onChange={(e) => handleInputChange(e.target.value)}
          onBlur={() => setDraft(null)}
          placeholder={t('form.colorPlaceholder')}
          aria-invalid={isInvalid}
        />
      </div>
    </Field>
  );
};
