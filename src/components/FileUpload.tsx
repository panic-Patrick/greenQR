import { CloudUpload } from 'lucide-react';
import { type ChangeEvent, type DragEvent, useState } from 'react';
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
import { FieldError, FieldTitle } from '@/components/ui/field';
import { cn } from '@/lib/utils';
import { validateImageFile } from '@/utils/validation';
import { iconOptions, iconUrl } from './iconOptions';

const actionClass = 'h-auto min-h-9 flex-1 px-3 py-2 whitespace-normal';

interface FileUploadProps {
  label: string;
  /** Erhält SVG-Quelltext oder, bei Pixelbildern, eine data-URL. */
  onSelect: (logo: string) => void;
  onReset: () => void;
  onRemove: () => void;
}

export const FileUpload = ({ label, onSelect, onReset, onRemove }: FileUploadProps) => {
  const { t } = useTranslation();
  const [dragActive, setDragActive] = useState(false);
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

  const handleDrag = (event: DragEvent) => {
    event.preventDefault();
    setDragActive(event.type !== 'dragleave');
  };

  const handleDrop = (event: DragEvent) => {
    event.preventDefault();
    setDragActive(false);
    const file = event.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleIconSelect = async (file: string) => {
    setDialogOpen(false);
    try {
      const response = await fetch(iconUrl(file));
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      onSelect(await response.text());
      setErrorKey(null);
    } catch (error) {
      console.error('Icon konnte nicht geladen werden:', error);
      setErrorKey('upload.iconError');
    }
  };

  const clearErrorAnd = (action: () => void) => () => {
    setErrorKey(null);
    action();
  };

  return (
    <div className="space-y-2">
      <FieldTitle>{label}</FieldTitle>

      <div className="flex flex-col gap-2 sm:flex-row">
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger render={<Button variant="outline" className={actionClass} />}>
            {label} (Icon wählen)
          </DialogTrigger>
          <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">Icon auswählen</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 sm:gap-4">
              {iconOptions.map((option) => (
                <Button
                  key={option.file}
                  variant="outline"
                  className="h-auto min-h-16 flex-col gap-1 p-2 text-xs"
                  onClick={() => handleIconSelect(option.file)}
                >
                  {/* Als Maske, damit die schwarzen SVGs auf dunklem Grund sichtbar sind */}
                  <span
                    aria-hidden="true"
                    className="size-8 bg-foreground"
                    style={{ mask: `url(${iconUrl(option.file)}) center / contain no-repeat` }}
                  />
                  {option.label}
                </Button>
              ))}
            </div>
            <DialogFooter>
              <DialogClose render={<Button variant="secondary" />}>Abbrechen</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Button variant="outline" className={actionClass} onClick={clearErrorAnd(onReset)}>
          {t('form.resetToSunflower')}
        </Button>

        <Button variant="destructive" className={actionClass} onClick={clearErrorAnd(onRemove)}>
          {t('upload.removeImage')}
        </Button>
      </div>

      <label
        className={cn(
          'relative flex cursor-pointer flex-col items-center gap-2 rounded-lg border-2 border-dashed border-input p-6 text-center text-sm text-muted-foreground transition-colors',
          'focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 hover:border-green-500 hover:bg-green-900/20',
          dragActive && 'border-green-500 bg-green-900/20',
          errorKey && 'border-destructive',
        )}
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          accept="image/png,image/jpeg,image/svg+xml"
          onChange={handleFileChange}
          className="sr-only"
          aria-describedby={errorKey ? 'file-error' : undefined}
        />
        <CloudUpload className="size-8" aria-hidden="true" />
        <span>
          <span className="block font-medium text-green-400">{t('upload.clickToUpload')}</span>
          <span className="block">{t('upload.or')}</span>
          <span className="block font-medium">{t('upload.dragAndDrop')}</span>
        </span>
        <span className="text-xs">{t('upload.fileTypes')}</span>
      </label>

      {errorKey && <FieldError id="file-error">{t(errorKey)}</FieldError>}
    </div>
  );
};
