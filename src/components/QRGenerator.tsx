import { FrameIcon, ImageIcon, PaletteIcon, PencilLineIcon, ShapesIcon, TriangleAlertIcon } from 'lucide-react';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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

const sections = [
  { id: 'content', icon: PencilLineIcon, label: 'sections.content' },
  { id: 'shapes', icon: ShapesIcon, label: 'style.title' },
  { id: 'colors', icon: PaletteIcon, label: 'form.colorsLabel' },
  { id: 'logo', icon: ImageIcon, label: 'sections.logo' },
  { id: 'frame', icon: FrameIcon, label: 'frame.title' },
] as const;

// Ab "lg" scrollt nur der Bereich, Vorschau und Download bleiben stehen
const panel = 'min-h-0 p-4 sm:p-6 lg:overflow-y-auto lg:[scrollbar-gutter:stable]';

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
    <>
      <header className="flex items-center gap-x-6 border-b px-4 py-2 sm:px-6">
        <h1 className="font-wordmark text-4xl leading-none font-bold">{t('title')}</h1>
        <p className="min-w-0 flex-1 text-xs text-muted-foreground max-md:sr-only">{t('subtitle')}</p>
        <div className="ml-auto">
          <LanguageSwitcher />
        </div>
      </header>

      <main
        id="main-content"
        className="flex min-h-0 flex-1 flex-col lg:grid lg:grid-cols-2 xl:grid-cols-[32rem_minmax(0,1fr)]"
      >
        <form onSubmit={(e) => e.preventDefault()} className="min-h-0 flex-1 bg-card lg:border-r">
          <Tabs defaultValue="content" className="h-full gap-0">
            <TabsList
              variant="line"
              aria-label={t('sections.label')}
              // Bleibt auf schmalen Bildschirmen direkt unter der Vorschau (10,5rem) stehen
              className="w-full gap-0 border-b px-1 group-data-horizontal/tabs:h-12 max-lg:sticky max-lg:top-42 max-lg:z-10 max-lg:bg-card max-lg:[@media(max-height:30rem)]:static sm:px-3"
            >
              {sections.map(({ id, icon: Icon, label }) => (
                <TabsTrigger key={id} value={id} className="after:bg-primary">
                  <Icon data-icon="inline-start" aria-hidden="true" className="max-sm:hidden" />
                  {t(label)}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="content" className={panel}>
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
              <section className="mt-8 flex flex-col gap-2 border-t pt-5">
                <h2 className="text-xs">{t(`tips.${qrType}.title`)}</h2>
                <ul className="flex list-[square] flex-col gap-1 pl-5 text-xs text-muted-foreground">
                  {(t(`tips.${qrType}.items`, { returnObjects: true }) as string[]).map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </section>
            </TabsContent>

            <TabsContent value="shapes" className={panel}>
              <QRStyleSelector value={shapes} onChange={setShapes} />
            </TabsContent>

            <TabsContent value="colors" className={panel}>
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
            </TabsContent>

            <TabsContent value="logo" className={panel}>
              <FieldGroup>
                <FieldSet>
                  <FieldLegend>{t('form.logoLabel')}</FieldLegend>
                  <FileUpload hasLogo={logo !== null} onSelect={setLogo} onRemove={() => setLogo(null)} />
                </FieldSet>
                <ColorPicker
                  color={colors.icon}
                  onChange={(icon) => setColors({ ...colors, icon })}
                  label={t('form.iconColorLabel')}
                />
              </FieldGroup>
            </TabsContent>

            <TabsContent value="frame" className={panel}>
              <FrameSelector value={frame} background={colors.background} onChange={setFrame} />
            </TabsContent>
          </Tabs>
        </form>

        <div className="contents min-w-0 lg:flex lg:min-h-0 lg:flex-col">
          <QRCodePreview value={deferredQrValue} colors={colors} shapes={shapes} frame={frame} logo={logo} />
        </div>
      </main>
    </>
  );
};
