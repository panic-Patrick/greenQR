import { CircleAlertIcon, DownloadIcon, QrCodeIcon } from 'lucide-react';
import type QRCodeStyling from 'qr-code-styling';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { Spinner } from '@/components/ui/spinner';
import type { QRBodyShape, QREyeShape } from '@/types/qr';
import { toUtf8ByteString } from '@/utils/logo';
import { Segmented } from './Segmented';

// Kantenlänge des Downloads in Pixeln; der Rand ist die Ruhezone, die Scanner brauchen
const SIZE = 1024;
const QUIET_ZONE = 88;

const exportFormats = [
  { value: 'png', label: 'PNG' },
  { value: 'svg', label: 'SVG' },
] as const;

type ExportFormat = (typeof exportFormats)[number]['value'];

type DownloadStatus = 'idle' | 'downloading' | 'success' | 'error';

interface QRCodePreviewProps {
  value: string;
  color: string;
  /** Bild-URL oder data-URL; ohne Angabe entsteht ein Code ohne Logo. */
  logoUrl?: string;
  isGenerating: boolean;
  bodyShape: QRBodyShape;
  eyeFrameShape: QREyeShape;
  eyeBallShape: QREyeShape;
}

export const QRCodePreview = ({
  value,
  color,
  logoUrl,
  isGenerating,
  bodyShape,
  eyeFrameShape,
  eyeBallShape,
}: QRCodePreviewProps) => {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);
  const qrCodeRef = useRef<QRCodeStyling | null>(null);
  const [hasError, setHasError] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState<DownloadStatus>('idle');
  const [exportFormat, setExportFormat] = useState<ExportFormat>('png');

  useEffect(() => {
    let cancelled = false;

    const render = async () => {
      // Erst im Browser laden: die Bibliothek benötigt das DOM
      const { default: QRCodeStyling } = await import('qr-code-styling');
      const container = containerRef.current;
      if (cancelled || !container) return;

      container.replaceChildren();
      qrCodeRef.current = null;

      const qrCode = new QRCodeStyling({
        width: SIZE,
        height: SIZE,
        margin: QUIET_ZONE,
        data: toUtf8ByteString(value),
        // Skalierte SVGs zeigen Haarlinien zwischen den Modulen, ein Canvas nicht
        type: 'canvas',
        dotsOptions: { color, type: bodyShape },
        cornersSquareOptions: { type: eyeFrameShape },
        cornersDotOptions: { type: eyeBallShape },
        image: logoUrl,
        imageOptions: { crossOrigin: 'anonymous', margin: 8 },
        qrOptions: { errorCorrectionLevel: 'H', mode: 'Byte' },
      });
      qrCode.append(container);
      qrCodeRef.current = qrCode;
      setHasError(false);
    };

    render().catch((error) => {
      // z. B. wenn der Inhalt nicht mehr in einen QR-Code passt
      console.error('QR-Code konnte nicht erzeugt werden:', error);
      if (!cancelled) setHasError(true);
    });

    return () => {
      cancelled = true;
    };
  }, [value, color, logoUrl, bodyShape, eyeFrameShape, eyeBallShape]);

  const handleDownload = async () => {
    if (!qrCodeRef.current) return;
    setDownloadStatus('downloading');
    try {
      const date = new Date().toISOString().slice(0, 10);
      await qrCodeRef.current.download({ name: `qrcode-${date}`, extension: exportFormat });
      setDownloadStatus('success');
      setTimeout(() => setDownloadStatus('idle'), 2000);
    } catch (error) {
      console.error('Download failed:', error);
      setDownloadStatus('error');
      setTimeout(() => setDownloadStatus('idle'), 3000);
    }
  };

  const isEmpty = !value.trim();

  const downloadLabel = {
    idle: t('preview.download', { format: exportFormat.toUpperCase() }),
    downloading: t('preview.downloading'),
    success: t('preview.downloadSuccess'),
    error: t('preview.downloadError'),
  }[downloadStatus];

  return (
    <>
      <div className="flex flex-1 items-center justify-center p-6 sm:p-12">
        <div className="relative aspect-square w-full max-w-[min(34rem,calc(100vh-11rem))]">
          {isEmpty ? (
            <Empty className="size-full border">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <QrCodeIcon aria-hidden="true" />
                </EmptyMedia>
                <EmptyTitle>{t('preview.emptyTitle')}</EmptyTitle>
                <EmptyDescription>{t('preview.emptyPlaceholder')}</EmptyDescription>
              </EmptyHeader>
            </Empty>
          ) : (
            <>
              {/* Den Inhalt dieses Elements verwaltet qr-code-styling, nicht React */}
              <div
                ref={containerRef}
                role="img"
                aria-label={t('preview.code', { value })}
                className="size-full [&>canvas]:size-full"
              />
              {hasError ? (
                <div className="absolute inset-0 flex items-center justify-center bg-card">
                  <Alert variant="destructive">
                    <CircleAlertIcon aria-hidden="true" />
                    <AlertTitle>{t('preview.errorTitle')}</AlertTitle>
                    <AlertDescription>{t('preview.error')}</AlertDescription>
                  </Alert>
                </div>
              ) : (
                isGenerating && (
                  <div className="absolute inset-0 flex items-center justify-center bg-background/70">
                    <Spinner aria-label={t('preview.generating')} />
                  </div>
                )
              )}
            </>
          )}
        </div>
      </div>

      <div className="flex gap-2 p-4 sm:px-8">
        <Segmented
          label={t('preview.format')}
          value={exportFormat}
          onChange={setExportFormat}
          options={exportFormats}
        />
        <Button
          size="lg"
          variant={downloadStatus === 'error' ? 'destructive' : 'default'}
          onClick={handleDownload}
          disabled={isEmpty || hasError || isGenerating || downloadStatus === 'downloading'}
          className="flex-1"
        >
          {downloadStatus === 'downloading' ? (
            <Spinner data-icon="inline-start" aria-hidden="true" />
          ) : (
            <DownloadIcon data-icon="inline-start" aria-hidden="true" />
          )}
          {downloadLabel}
        </Button>
      </div>
    </>
  );
};
