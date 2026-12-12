import { LinkIcon, MailIcon, UserIcon, WifiIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { QRType } from '@/types/qr';

const types = [
  { id: 'url', icon: LinkIcon },
  { id: 'wifi', icon: WifiIcon },
  { id: 'vcard', icon: UserIcon },
  { id: 'email', icon: MailIcon },
] satisfies { id: QRType; icon: typeof LinkIcon }[];

/** Reiterleiste für den Inhaltstyp; gehört in eine `Tabs`-Komponente. */
export const QRTypeSelector = () => {
  const { t } = useTranslation();

  return (
    <TabsList className="w-full" aria-label={t('form.typeLabel')}>
      {types.map(({ id, icon: Icon }) => (
        <TabsTrigger key={id} value={id}>
          <Icon data-icon="inline-start" aria-hidden="true" className="hidden min-[24rem]:block" />
          {t(`types.${id}`)}
        </TabsTrigger>
      ))}
    </TabsList>
  );
};
