import { ReactQRCode, type GradientSettings, type ReactQRCodeRef } from '@lglab/react-qr-code';
import { CircleAlertIcon, DownloadIcon, QrCodeIcon } from 'lucide-react';
import { memo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { cn } from '@/lib/utils';
import type { Logo, QRColors, QRFrame, QRShapes } from '@/types/qr';
import { isFilledFrame, toFrameSettings } from '@/utils/frame';
import { logoToDataUrl } from '@/utils/logo';
import { fitsInQrCode } from '@/utils/validation';
import { Segmented } from './Segmented';

// Breite des Downloads in Pixeln
const SIZE = 1024;
// Ruhezone in Modulen, die der QR-Standard für Scanner vorschreibt
const QUIET_ZONE = 4;
// Längste Seite des Logos; bei Fehlerkorrektur H bleibt der Code damit lesbar
const LOGO_SIZE = SIZE * 0.22;

// Übliche Darstellung für „durchsichtig“; liegt nur in der Vorschau hinter dem Code
const checkerboard = 'bg-[repeating-conic-gradient(#d4d4d4_0_25%,#fff_0_50%)] bg-size-[1.5rem_1.5rem]';

const exportFormats = [
  { value: 'png', label: 'PNG' },
  { value: 'jpeg', label: 'JPG' },
  { value: 'svg', label: 'SVG' },
] as const;

type ExportFormat = (typeof exportFormats)[number]['value'];

const toImageSettings = (logo: Logo, color: string) => {
  const scale = LOGO_SIZE / Math.max(logo.width, logo.height);
  return {
    src: logoToDataUrl(logo.source, color),
    width: logo.width * scale,
    height: logo.height * scale,
    excavate: true,
  };
};

const toGradient = ({ fill, code, gradientEnd }: QRColors): GradientSettings | undefined =>
  fill === 'solid'
    ? undefined
    : {
        type: fill,
        rotation: 45,
        stops: [
          { offset: '0%', color: code },
          { offset: '100%', color: gradientEnd },
        ],
      };

interface QRCodePreviewProps {
  value: string;
  colors: QRColors;
  shapes: QRShapes;
  frame: QRFrame;
  logo: Logo | null;
}

export const QRCodePreview = memo(({ value, colors, shapes, frame, logo }: QRCodePreviewProps) => {
  const { t } = useTranslation();
  const qrCodeRef = useRef<ReactQRCodeRef>(null);
  const [exportFormat, setExportFormat] = useState<ExportFormat>('png');

  const isEmpty = !value.trim();
  // JPG kennt keine Transparenz und bekommt immer die Hintergrundfarbe
  const isTransparent = colors.transparent && exportFormat !== 'jpeg';
  const isTooLong = !fitsInQrCode(value);

  const handleDownload = () => {
    const date = new Date().toISOString().slice(0, 10);
    qrCodeRef.current?.download({ name: `qrcode-${date}`, format: exportFormat, size: SIZE });
  };

  const renderContent = () => {
    if (isEmpty) {
      return (
        <Empty className="size-full border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <QrCodeIcon aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>{t('preview.emptyTitle')}</EmptyTitle>
            <EmptyDescription>{t('preview.emptyPlaceholder')}</EmptyDescription>
          </EmptyHeader>
        </Empty>
      );
    }
    if (isTooLong) {
      return (
        <Alert variant="destructive">
          <CircleAlertIcon aria-hidden="true" />
          <AlertTitle>{t('preview.errorTitle')}</AlertTitle>
          <AlertDescription>{t('preview.error')}</AlertDescription>
        </Alert>
      );
    }
    return (
      <ReactQRCode
        ref={qrCodeRef}
        value={value}
        size={SIZE}
        level="H"
        marginSize={QUIET_ZONE}
        background={isTransparent && !isFilledFrame(frame) ? 'transparent' : colors.background}
        gradient={toGradient(colors)}
        dataModulesSettings={{ style: shapes.module, color: colors.code }}
        finderPatternOuterSettings={{ style: shapes.outer, color: colors.code }}
        finderPatternInnerSettings={{ style: shapes.inner, color: colors.code }}
        imageSettings={logo ? toImageSettings(logo, colors.icon) : undefined}
        frameSettings={toFrameSettings(frame)}
        svgProps={{
          className: cn('size-full', isTransparent && checkerboard),
          // Füllt auch die Fläche außerhalb des Rahmens und landet so im Download
          style: isTransparent ? undefined : { backgroundColor: colors.background },
          'aria-label': t('preview.code', { value }),
        }}
      />
    );
  };

  return (
    <>
      <div className="flex flex-1 items-center justify-center p-6 sm:p-12">
        <div className="flex aspect-square w-full min-w-0 max-w-[min(34rem,calc(100vh-11rem))] items-center">
          {renderContent()}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 p-4 sm:px-8">
        <Segmented
          label={t('preview.format')}
          value={exportFormat}
          onChange={setExportFormat}
          options={exportFormats}
        />
        <Button size="lg" onClick={handleDownload} disabled={isEmpty || isTooLong} className="flex-1">
          <DownloadIcon data-icon="inline-start" aria-hidden="true" />
          {t('preview.download', { format: exportFormats.find(({ value }) => value === exportFormat)?.label })}
        </Button>
      </div>
    </>
  );
});
QRCodePreview.displayName = 'QRCodePreview';
