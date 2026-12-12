import { Link, Mail, User, Wifi } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { FieldTitle } from '@/components/ui/field';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import type { QRType } from '@/types/qr';

const types = [
  { id: 'url', icon: Link },
  { id: 'wifi', icon: Wifi },
  { id: 'vcard', icon: User },
  { id: 'email', icon: Mail },
] satisfies { id: QRType; icon: typeof Link }[];

interface QRTypeSelectorProps {
  selectedType: QRType;
  onTypeChange: (type: QRType) => void;
}

export const QRTypeSelector = ({ selectedType, onTypeChange }: QRTypeSelectorProps) => {
  const { t } = useTranslation();

  return (
    <div className="space-y-3">
      <FieldTitle id="qr-type-label">{t('form.typeLabel')}</FieldTitle>
      <ToggleGroup
        variant="outline"
        aria-labelledby="qr-type-label"
        value={[selectedType]}
        // Ein Klick auf den aktiven Typ liefert eine leere Auswahl und wird ignoriert
        onValueChange={([type]) => type && onTypeChange(type as QRType)}
        className="grid w-full grid-cols-2 gap-3 md:grid-cols-4"
      >
        {types.map(({ id, icon: Icon }) => (
          <ToggleGroupItem
            key={id}
            value={id}
            className="h-auto flex-col gap-2 border-2 bg-card p-4 hover:border-green-300 aria-pressed:border-green-500 aria-pressed:bg-green-900/20 aria-pressed:text-green-300"
          >
            <Icon className="size-6" aria-hidden="true" />
            {t(`types.${id}`)}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
};
