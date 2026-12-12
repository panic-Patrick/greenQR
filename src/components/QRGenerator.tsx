import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FieldGroup, FieldLegend, FieldSet } from '@/components/ui/field';
import { Tabs, TabsContent } from '@/components/ui/tabs';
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

export const QRGenerator = () => {
  const { t } = useTranslation();

  const [qrType, setQrType] = useState<QRType>('url');
  // Fehler erst zeigen, wenn ein Feld verlassen wurde
  const [touched, setTouched] = useState(false);
  const [url, setUrl] = useState('');
  const [wifiConfig, setWifiConfig] = useState(initialWiFiConfig);
  const [vcardConfig, setVcardConfig] = useState(initialVCardConfig);
  const [emailConfig, setEmailConfig] = useState(initialEmailConfig);
  const [color, setColor] = useState('#000000');
  const [iconColor, setIconColor] = useState('#000000');
  // SVG-Quelltext oder, bei Pixelbildern, eine data-URL
  const [logo, setLogo] = useState<string | null>(null);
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
    if (!touched) return {};
    const validate = {
      url: () => validateUrl(url),
      wifi: () => validateWiFiConfig(wifiConfig),
      vcard: () => validateVCardConfig(vcardConfig),
      email: () => validateEmailConfig(emailConfig),
    }[qrType];
    return Object.fromEntries(Object.entries(validate()).map(([field, key]) => [field, t(key)]));
  }, [touched, qrType, url, wifiConfig, vcardConfig, emailConfig, t]);

  const handleTypeChange = (type: QRType) => {
    setQrType(type);
    setTouched(false);
  };

  const logoUrl = useMemo(
    () => (logo ? logoToDataUrl(colorizeSvg(logo, iconColor)) : undefined),
    [logo, iconColor],
  );

  const debouncedQrValue = useDebounce(qrValue, 300);
  const debouncedColor = useDebounce(color, 300);
  const isGenerating = debouncedQrValue !== qrValue || debouncedColor !== color;

  return (
    <main id="main-content" className="grid lg:grid-cols-2">
      <div className="flex flex-col gap-8 px-4 py-6 sm:px-8 sm:py-8 xl:px-12">
        <header className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <h1 className="font-wordmark text-6xl leading-none font-bold">{t('title')}</h1>
            <LanguageSwitcher />
          </div>
          <p className="max-w-[46ch] text-sm text-muted-foreground">{t('subtitle')}</p>
        </header>

        <form onSubmit={(e) => e.preventDefault()}>
          <FieldGroup className="gap-8">
            <Tabs value={qrType} onValueChange={(type) => handleTypeChange(type as QRType)} className="gap-5">
              <QRTypeSelector />
              <div onBlur={() => setTouched(true)}>
                <TabsContent value="url">
                  <URLForm value={url} onChange={setUrl} error={errors.url} />
                </TabsContent>
                <TabsContent value="wifi">
                  <WiFiForm config={wifiConfig} onChange={setWifiConfig} errors={errors} />
                </TabsContent>
                <TabsContent value="vcard">
                  <VCardForm config={vcardConfig} onChange={setVcardConfig} errors={errors} />
                </TabsContent>
                <TabsContent value="email">
                  <EmailForm config={emailConfig} onChange={setEmailConfig} errors={errors} />
                </TabsContent>
              </div>
            </Tabs>

          <FieldSet>
            <FieldLegend>{t('form.logoLabel')}</FieldLegend>
            <FileUpload hasLogo={logo !== null} onSelect={setLogo} onRemove={() => setLogo(null)} />
          </FieldSet>

          <FieldSet>
            <FieldLegend>{t('style.title')}</FieldLegend>
            <QRStyleSelector
              bodyShape={bodyShape}
              onBodyShapeChange={setBodyShape}
              eyeFrameShape={eyeFrameShape}
              onEyeFrameShapeChange={setEyeFrameShape}
              eyeBallShape={eyeBallShape}
              onEyeBallShapeChange={setEyeBallShape}
            />
          </FieldSet>

          <FieldSet>
            <FieldLegend>{t('form.colorsLabel')}</FieldLegend>
            <div className="flex flex-col gap-4 sm:flex-row">
              <ColorPicker color={color} onChange={setColor} label={t('form.colorLabel')} />
              <ColorPicker color={iconColor} onChange={setIconColor} label={t('form.iconColorLabel')} />
            </div>
          </FieldSet>
          </FieldGroup>
        </form>
      </div>

      <div className="flex flex-col bg-card lg:sticky lg:top-0 lg:row-span-2 lg:h-screen">
        <QRCodePreview
          value={debouncedQrValue}
          color={debouncedColor}
          logoUrl={logoUrl}
          isGenerating={isGenerating}
          bodyShape={bodyShape}
          eyeFrameShape={eyeFrameShape}
          eyeBallShape={eyeBallShape}
        />
      </div>

      <div className="px-4 py-8 sm:px-8 xl:px-12">
        <section className="flex flex-col gap-2">
          <h2 className="text-sm">{t(`tips.${qrType}.title`)}</h2>
          <ul className="flex list-[square] flex-col gap-1 pl-5 text-sm text-muted-foreground">
            {(t(`tips.${qrType}.items`, { returnObjects: true }) as string[]).map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
};
