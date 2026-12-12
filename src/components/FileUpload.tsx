import type { IconDefinition } from '@fortawesome/free-solid-svg-icons';
import { CloudUploadIcon } from 'lucide-react';
import { type ChangeEvent, type DragEvent, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';
import { Field, FieldError } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { iconShape, iconToSvg } from '@/utils/logo';
import { validateImageFile } from '@/utils/validation';
import { iconOptions } from './iconOptions';

const LibraryIcon = ({ icon }: { icon: IconDefinition }) => {
  const { width, height, paths } = iconShape(icon);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="size-6" fill="currentColor" aria-hidden="true">
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
};

interface FileUploadProps {
  hasLogo: boolean;
  /** Erhält SVG-Quelltext oder, bei Pixelbildern, eine data-URL. */
  onSelect: (logo: string) => void;
  onRemove: () => void;
}

export const FileUpload = ({ hasLogo, onSelect, onRemove }: FileUploadProps) => {
  const { t } = useTranslation();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [errorKey, setErrorKey] = useState<string | null>(null);

  const handleFile = (file: File) => {
    const error = validateImageFile(file);
    setErrorKey(error);
    if (error) return;

    const reader = new FileReader();
    reader.onload = () => onSelect(reader.result as string);
    if (file.type === 'image/svg+xml') {
      reader.readAsText(file);
    } else {
      reader.readAsDataURL(file);
    }
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) handleFile(file);
    // Erlaubt, dieselbe Datei erneut auszuwählen
    event.target.value = '';
  };

  const handleDrop = (event: DragEvent) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleIconSelect = (icon: IconDefinition) => {
    onSelect(iconToSvg(icon));
    setErrorKey(null);
    setDialogOpen(false);
  };

  const handleRemove = () => {
    setErrorKey(null);
    onRemove();
  };

  return (
    <Field data-invalid={!!errorKey}>
      <Empty className="border" onDragOver={(event) => event.preventDefault()} onDrop={handleDrop}>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <CloudUploadIcon aria-hidden="true" />
          </EmptyMedia>
          <EmptyTitle>{t('upload.title')}</EmptyTitle>
          <EmptyDescription>{t('upload.fileTypes')}</EmptyDescription>
        </EmptyHeader>
        <EmptyContent className="flex-row flex-wrap justify-center">
          <Input
            ref={inputRef}
            type="file"
            accept="image/png,image/jpeg,image/svg+xml"
            onChange={handleFileChange}
            aria-label={t('upload.button')}
            className="hidden"
          />
          <Button
            aria-describedby={errorKey ? 'file-error' : undefined}
            onClick={() => inputRef.current?.click()}
          >
            {t('upload.button')}
          </Button>

          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger render={<Button variant="outline" />}>{t('logo.choose')}</DialogTrigger>
            <DialogContent className="sm:max-w-3xl" showCloseButton={false}>
              <DialogHeader>
                <DialogTitle>{t('logo.dialogTitle')}</DialogTitle>
              </DialogHeader>
              <div className="-mx-4 grid max-h-[70vh] grid-cols-3 gap-2 overflow-y-auto px-4 py-1 sm:grid-cols-5">
                {iconOptions.map(({ icon, label }) => (
                  <Button
                    key={label}
                    variant="outline"
                    className="h-auto flex-col py-3"
                    onClick={() => handleIconSelect(icon)}
                  >
                    <LibraryIcon icon={icon} />
                    {label}
                  </Button>
                ))}
              </div>
              <DialogFooter>
                <DialogClose render={<Button variant="outline" />}>{t('logo.cancel')}</DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {hasLogo && (
            <Button variant="destructive" onClick={handleRemove}>
              {t('logo.remove')}
            </Button>
          )}
        </EmptyContent>
      </Empty>
      <FieldError id="file-error">{errorKey && t(errorKey)}</FieldError>
    </Field>
  );
};
