import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useDebounce } from '@/hooks/useDebounce';
import type { EmailConfig, FieldErrors, QRBodyShape, QREyeShape, QRType, VCardConfig, WiFiConfig } from '@/types/qr';
import { colorizeSvg, logoToDataUrl } from '@/utils/logo';
import { generateEmailString, generateVCardString, generateWiFiString } from '@/utils/qrGenerators';
import { validateEmailConfig, validateUrl, validateVCardConfig, validateWiFiConfig } from '@/utils/validation';
import { ColorPicker } from './ColorPicker';
import { FileUpload } from './FileUpload';
import { EmailForm } from './forms/EmailForm';
import { URLForm } from './forms/URLForm';
import { VCardForm } from './forms/VCardForm';
import { WiFiForm } from './forms/WiFiForm';
import { LanguageSwitcher } from './LanguageSwitcher';
import { QRCodePreview } from './QRCodePreview';
import { QRStyleSelector } from './QRStyleSelector';
import { QRTypeSelector } from './QRTypeSelector';

const initialWiFiConfig: WiFiConfig = {
  ssid: '',
  password: '',
  security: 'WPA',
  hidden: false,
};

const initialVCardConfig: VCardConfig = {
  firstName: '',
  lastName: '',
  organization: '',
  title: '',
  titleType: 'none',
  department: '',
  alternativeName: '',
  notes: '',
  phones: [''],
  emails: [''],
  website: '',
  address: '',
  city: '',
  state: '',
  zip: '',
  country: '',
};

const initialEmailConfig: EmailConfig = {
  to: '',
  subject: '',
  body: '',
};

const DEFAULT_LOGO_URL = '/sunflower.svg';

/** Sonnenblume, kein Logo oder ein eigenes (SVG-Quelltext bzw. data-URL). */
type Logo = { kind: 'default' } | { kind: 'none' } | { kind: 'custom'; source: string };

const panelClass =
  'bg-emerald-900/10 shadow-lg ring-emerald-800 backdrop-blur-sm sm:[--card-spacing:--spacing(6)]';

export const QRGenerator = () => {
  const { t } = useTranslation();

  const [qrType, setQrType] = useState<QRType>('url');
  const [url, setUrl] = useState('');
  const [wifiConfig, setWifiConfig] = useState(initialWiFiConfig);
  const [vcardConfig, setVcardConfig] = useState(initialVCardConfig);
  const [emailConfig, setEmailConfig] = useState(initialEmailConfig);
  const [color, setColor] = useState('#000000');
  const [iconColor, setIconColor] = useState('#000000');
  const [logo, setLogo] = useState<Logo>({ kind: 'default' });
  const [bodyShape, setBodyShape] = useState<QRBodyShape>('square');
  const [eyeFrameShape, setEyeFrameShape] = useState<QREyeShape>('square');
  const [eyeBallShape, setEyeBallShape] = useState<QREyeShape>('square');

  const qrValue = useMemo(() => {
    switch (qrType) {
      case 'url':
        return url && !/^https?:\/\//i.test(url) ? `https://${url}` : url;
      case 'wifi':
        return generateWiFiString(wifiConfig);
      case 'vcard':
        return generateVCardString(vcardConfig);
      case 'email':
        return generateEmailString(emailConfig);
    }
  }, [qrType, url, wifiConfig, vcardConfig, emailConfig]);

  const errors = useMemo<FieldErrors>(() => {
    const validate = {
      url: () => validateUrl(url),
      wifi: () => validateWiFiConfig(wifiConfig),
      vcard: () => validateVCardConfig(vcardConfig),
      email: () => validateEmailConfig(emailConfig),
    }[qrType];
    return Object.fromEntries(Object.entries(validate()).map(([field, key]) => [field, t(key)]));
  }, [qrType, url, wifiConfig, vcardConfig, emailConfig, t]);

  const logoUrl = useMemo(() => {
    if (logo.kind === 'none') return undefined;
    if (logo.kind === 'default') return DEFAULT_LOGO_URL;
    return logoToDataUrl(colorizeSvg(logo.source, iconColor));
  }, [logo, iconColor]);

  const debouncedQrValue = useDebounce(qrValue, 300);
  const debouncedColor = useDebounce(color, 300);
  const isGenerating = debouncedQrValue !== qrValue || debouncedColor !== color;

  return (
    <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-8">
      <header className="mb-8 text-center">
        <div className="mb-4 grid grid-cols-[1fr_auto_1fr] items-center">
          <h1 className="col-start-2 text-4xl font-bold">{t('title')}</h1>
          <div className="justify-self-end">
            <LanguageSwitcher />
          </div>
        </div>
        <p className="text-lg text-muted-foreground">{t('subtitle')}</p>
      </header>

      <main id="main-content" className="grid items-start gap-8 lg:grid-cols-2">
        <Card className={panelClass}>
          <CardContent>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()} aria-label="QR Code Einstellungen">
              <QRTypeSelector selectedType={qrType} onTypeChange={setQrType} />

              {qrType === 'url' && <URLForm value={url} onChange={setUrl} error={errors.url} />}
              {qrType === 'wifi' && <WiFiForm config={wifiConfig} onChange={setWifiConfig} errors={errors} />}
              {qrType === 'vcard' && <VCardForm config={vcardConfig} onChange={setVcardConfig} errors={errors} />}
              {qrType === 'email' && <EmailForm config={emailConfig} onChange={setEmailConfig} errors={errors} />}

              <FileUpload
                label={t('form.logoLabel')}
                onSelect={(source) => setLogo({ kind: 'custom', source })}
                onReset={() => setLogo({ kind: 'default' })}
                onRemove={() => setLogo({ kind: 'none' })}
              />

              <QRStyleSelector
                bodyShape={bodyShape}
                onBodyShapeChange={setBodyShape}
                eyeFrameShape={eyeFrameShape}
                onEyeFrameShapeChange={setEyeFrameShape}
                eyeBallShape={eyeBallShape}
                onEyeBallShapeChange={setEyeBallShape}
              />

              <div className="flex flex-col gap-4 sm:flex-row">
                <ColorPicker color={color} onChange={setColor} label={t('form.colorLabel')} />
                <ColorPicker
                  color={iconColor}
                  onChange={setIconColor}
                  label={`${t('form.logoLabel')} (Icon-Farbe)`}
                />
              </div>
            </form>
          </CardContent>
        </Card>

        <section className="space-y-6 lg:sticky lg:top-8" aria-label="QR Code Vorschau">
          <Card className={panelClass}>
            <CardContent>
              <QRCodePreview
                value={debouncedQrValue}
                color={debouncedColor}
                logoUrl={logoUrl}
                isGenerating={isGenerating}
                bodyShape={bodyShape}
                eyeFrameShape={eyeFrameShape}
                eyeBallShape={eyeBallShape}
              />
            </CardContent>
          </Card>

          <Card className="bg-emerald-900/20 text-emerald-200 ring-emerald-800">
            <CardHeader>
              <CardTitle className="text-emerald-100">
                <h2>{t(`tips.${qrType}.title`)}</h2>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-1">
                {(t(`tips.${qrType}.items`, { returnObjects: true }) as string[]).map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
};
