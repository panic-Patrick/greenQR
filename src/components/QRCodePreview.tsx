import { Download, Loader2 } from 'lucide-react';
import type QRCodeStyling from 'qr-code-styling';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { QRBodyShape, QREyeShape } from '@/types/qr';
import { toUtf8ByteString } from '@/utils/logo';
import { ToggleSwitch } from './ToggleSwitch';

const SIZE = 256;

// qr-code-styling kennt 'circle' nicht; 'dot' ist dort die runde Form
const toCornerType = (shape: QREyeShape) => (shape === 'circle' ? 'dot' : shape);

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
  const [exportFormat, setExportFormat] = useState<'png' | 'svg'>('png');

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
        data: toUtf8ByteString(value),
        type: 'svg',
        dotsOptions: { color, type: bodyShape },
        cornersSquareOptions: { type: toCornerType(eyeFrameShape) },
        cornersDotOptions: { type: toCornerType(eyeBallShape) },
        image: logoUrl,
        imageOptions: { crossOrigin: 'anonymous', margin: 2 },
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

  if (!value.trim()) {
    return (
      <Card>
        <CardContent>
          <div className="mx-auto flex size-64 max-w-full items-center justify-center rounded-lg bg-muted p-4 text-center text-sm text-muted-foreground">
            {t('preview.emptyPlaceholder')}
          </div>
        </CardContent>
      </Card>
    );
  }

  const downloadLabel = {
    idle: `${exportFormat.toUpperCase()} ${t('preview.download')}`,
    downloading: 'Downloading...',
    success: t('preview.downloadSuccess'),
    error: t('preview.downloadError'),
  }[downloadStatus];

  return (
    <Card className="sm:[--card-spacing:--spacing(6)]">
      <CardHeader>
        <CardTitle className="text-lg font-bold">
          <h2>{t('preview.title')}</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative mx-auto size-64 overflow-hidden rounded-lg bg-white">
          {/* Den Inhalt dieses Elements verwaltet qr-code-styling, nicht React */}
          <div ref={containerRef} role="img" aria-label={`QR Code for ${value}`} className="size-full" />
          {hasError ? (
            <div
              role="alert"
              className="absolute inset-0 flex items-center justify-center bg-muted p-4 text-center text-sm text-destructive"
            >
              {t('preview.error')}
            </div>
          ) : (
            isGenerating && (
              <div
                role="status"
                className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-background text-sm text-muted-foreground"
              >
                <Loader2 className="size-8 animate-spin text-green-500" aria-hidden="true" />
                {t('preview.generating')}
              </div>
            )
          )}
        </div>
        <ToggleSwitch
          isOn={exportFormat === 'svg'}
          onToggle={(isSvg) => setExportFormat(isSvg ? 'svg' : 'png')}
          leftLabel="PNG"
          rightLabel="SVG"
          aria-label="PNG / SVG"
        />
        <Button
          onClick={handleDownload}
          disabled={hasError || isGenerating || downloadStatus === 'downloading'}
          className={cn(
            'h-12 w-full text-base',
            downloadStatus === 'success' && 'bg-green-600 hover:bg-green-700',
            downloadStatus === 'error' && 'bg-red-600 hover:bg-red-700',
          )}
        >
          {downloadStatus === 'downloading' ? (
            <Loader2 className="size-5 animate-spin" aria-hidden="true" />
          ) : (
            <Download className="size-5" aria-hidden="true" />
          )}
          {downloadLabel}
        </Button>
      </CardContent>
    </Card>
  );
};
