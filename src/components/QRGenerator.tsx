import { TriangleAlertIcon } from 'lucide-react';
import { useDeferredValue, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from '@/components/ui/field';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import type {
  EmailConfig,
  FieldErrors,
  Logo,
  QRColors,
  QRFrame,
  QRShapes,
  QRType,
  VCardConfig,
  WiFiConfig,
} from '@/types/qr';
import { isHardToScan } from '@/utils/color';
import {
  generateEmailString,
  generateUrlString,
  generateVCardString,
  generateWiFiString,
} from '@/utils/qrGenerators';
import { validateEmailConfig, validateUrl, validateVCardConfig, validateWiFiConfig } from '@/utils/validation';
import { ColorPicker } from './ColorPicker';
import { FileUpload } from './FileUpload';
import { EmailForm } from './forms/EmailForm';
import { URLForm } from './forms/URLForm';
import { VCardForm } from './forms/VCardForm';
import { WiFiForm } from './forms/WiFiForm';
import { FrameSelector } from './FrameSelector';
import { LanguageSwitcher } from './LanguageSwitcher';
import { QRCodePreview } from './QRCodePreview';
import { QRStyleSelector } from './QRStyleSelector';
import { QRTypeSelector } from './QRTypeSelector';
import { Segmented } from './Segmented';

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
  phones: [{ type: 'cell', number: '' }],
  emails: [''],
  website: '',
  addressType: 'home',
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

const initialShapes: QRShapes = { module: 'square', outer: 'square', inner: 'square' };

const initialColors: QRColors = { fill: 'solid', code: '#000000', gradientEnd: '#047857', background: '#FFFFFF', transparent: false, icon: '#000000' };

const initialFrame: QRFrame = { style: 'none', text: 'Scan me!', color: '#000000' };

export const QRGenerator = () => {
  const { t } = useTranslation();

  const [qrType, setQrType] = useState<QRType>('url');
  // Fehler erst zeigen, wenn ein Feld verlassen wurde
  const [touched, setTouched] = useState(false);
  const [url, setUrl] = useState('');
  const [wifiConfig, setWifiConfig] = useState(initialWiFiConfig);
  const [vcardConfig, setVcardConfig] = useState(initialVCardConfig);
  const [emailConfig, setEmailConfig] = useState(initialEmailConfig);
  const [logo, setLogo] = useState<Logo | null>(null);
  const [shapes, setShapes] = useState(initialShapes);
  const [colors, setColors] = useState(initialColors);
  const [frame, setFrame] = useState(initialFrame);

  const qrValue = useMemo(() => {
    switch (qrType) {
      case 'url':
        return generateUrlString(url);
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

  // Hält die Eingabe flüssig, wenn das Zeichnen großer Codes länger dauert
  const deferredQrValue = useDeferredValue(qrValue);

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
            <QRStyleSelector value={shapes} onChange={setShapes} />
          </FieldSet>

          <FieldSet>
            <FieldLegend>{t('form.colorsLabel')}</FieldLegend>
            <FieldGroup>
              <Field>
                <FieldTitle>{t('form.fill.label')}</FieldTitle>
                <div>
                  <Segmented
                    label={t('form.fill.label')}
                    value={colors.fill}
                    onChange={(fill) => setColors({ ...colors, fill })}
                    options={(['solid', 'linear', 'radial'] as const).map((value) => ({
                      value,
                      label: t(`form.fill.${value}`),
                    }))}
                  />
                </div>
              </Field>
              <div className="grid gap-5 sm:grid-cols-2">
                <ColorPicker
                  color={colors.code}
                  onChange={(code) => setColors({ ...colors, code })}
                  label={t('form.colorLabel')}
                />
                {colors.fill !== 'solid' && (
                  <ColorPicker
                    color={colors.gradientEnd}
                    onChange={(gradientEnd) => setColors({ ...colors, gradientEnd })}
                    label={t('form.gradientEndLabel')}
                  />
                )}
                <ColorPicker
                  color={colors.icon}
                  onChange={(icon) => setColors({ ...colors, icon })}
                  label={t('form.iconColorLabel')}
                />
                <ColorPicker
                  color={colors.background}
                  onChange={(background) => setColors({ ...colors, background })}
                  label={t('form.backgroundLabel')}
                />
              </div>
              <Field orientation="horizontal">
                <Checkbox
                  id="transparent"
                  checked={colors.transparent}
                  onCheckedChange={(transparent) => setColors({ ...colors, transparent })}
                />
                <FieldContent>
                  <FieldLabel htmlFor="transparent">{t('form.transparentLabel')}</FieldLabel>
                  <FieldDescription>{t('form.transparentHint')}</FieldDescription>
                </FieldContent>
              </Field>
              {isHardToScan(colors) && (
                <Alert variant="destructive">
                  <TriangleAlertIcon aria-hidden="true" />
                  <AlertTitle>{t('form.contrastTitle')}</AlertTitle>
                  <AlertDescription>{t('form.contrastHint')}</AlertDescription>
                </Alert>
              )}
            </FieldGroup>
          </FieldSet>

          <FieldSet>
            <FieldLegend>{t('frame.title')}</FieldLegend>
            <FrameSelector value={frame} background={colors.background} onChange={setFrame} />
          </FieldSet>
          </FieldGroup>
        </form>
      </div>

      <div className="flex min-w-0 flex-col bg-card lg:sticky lg:top-0 lg:row-span-2 lg:h-screen">
        <QRCodePreview value={deferredQrValue} colors={colors} shapes={shapes} frame={frame} logo={logo} />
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
