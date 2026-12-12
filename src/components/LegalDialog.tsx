import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

interface LegalDialogProps {
  trigger: string;
  title: string;
  children: ReactNode;
}

export const LegalDialog = ({ trigger, title, children }: LegalDialogProps) => (
  <Dialog>
    <DialogTrigger
      render={<Button variant="link" className="text-muted-foreground hover:text-foreground" />}
      aria-label={`${title} öffnen`}
    >
      {trigger}
    </DialogTrigger>
    <DialogContent className="max-h-[90vh] overflow-y-auto p-6 sm:max-w-4xl">
      <DialogHeader>
        <DialogTitle className="text-2xl font-bold">{title}</DialogTitle>
      </DialogHeader>
      <div className="space-y-6 text-sm leading-relaxed text-gray-300">{children}</div>
    </DialogContent>
  </Dialog>
);
