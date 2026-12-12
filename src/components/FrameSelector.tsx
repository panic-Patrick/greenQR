import { ReactQRCode } from '@lglab/react-qr-code';
import { useTranslation } from 'react-i18next';
import { FieldGroup } from '@/components/ui/field';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import type { QRFrame } from '@/types/qr';
import { toFrameSettings } from '@/utils/frame';
import { ColorPicker } from './ColorPicker';
import { TextField } from './forms/FormField';

const frameStyles = ['none', 'banner-bottom', 'banner-top', 'ticket', 'bubble', 'border'] as const;

interface FrameSelectorProps {
  value: QRFrame;
  background: string;
  onChange: (value: QRFrame) => void;
}

export const FrameSelector = ({ value, background, onChange }: FrameSelectorProps) => {
  const { t } = useTranslation();

  return (
    <FieldGroup>
      <ToggleGroup
        variant="outline"
        spacing={1}
        aria-label={t('frame.title')}
        value={[value.style]}
        // Ein Klick auf den aktiven Rahmen liefert eine leere Auswahl und wird ignoriert
        onValueChange={([style]) => style && onChange({ ...value, style: style as QRFrame['style'] })}
        className="grid w-full grid-cols-2 min-[24rem]:grid-cols-3 sm:grid-cols-6"
      >
        {frameStyles.map((style) => (
          <ToggleGroupItem key={style} value={style} className="h-auto flex-col gap-2 py-3">
            <ReactQRCode
              value="A"
              marginSize={2}
              background={background}
              frameSettings={toFrameSettings({ ...value, style })}
              svgProps={{
                className: 'size-18',
                style: { backgroundColor: background },
                role: undefined,
                'aria-hidden': true,
              }}
            />
            {t(`frame.styles.${style}`)}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      {value.style !== 'none' && (
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            id="frame-text"
            label={t('frame.text')}
            value={value.text}
            onValueChange={(text) => onChange({ ...value, text })}
            placeholder={t('frame.textPlaceholder')}
            maxLength={30}
          />
          <ColorPicker
            color={value.color}
            onChange={(color) => onChange({ ...value, color })}
            label={t('frame.color')}
          />
        </div>
      )}
    </FieldGroup>
  );
};
