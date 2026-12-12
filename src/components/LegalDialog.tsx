import { type ReactNode, useRef } from 'react';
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

interface LegalDialogProps {
  triggerKey: string;
  title: string;
  children: ReactNode;
}

export const LegalDialog = ({ triggerKey, title, children }: LegalDialogProps) => {
  const { t } = useTranslation();
  // Ohne festes Ziel läge der Fokus auf dem ersten Link, und der Text öffnete sich gescrollt
  const closeRef = useRef<HTMLButtonElement>(null);

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="link" />}>{t(triggerKey)}</DialogTrigger>
      <DialogContent className="sm:max-w-3xl" showCloseButton={false} initialFocus={closeRef}>
        <DialogHeader>
          <DialogTitle lang="de">{title}</DialogTitle>
        </DialogHeader>
        <div className="-mx-4 flex max-h-[70vh] flex-col gap-6 overflow-y-auto px-4" lang="de">
          {children}
        </div>
        <DialogFooter>
          <DialogClose ref={closeRef} render={<Button variant="outline" />}>{t('a11y.close')}</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
