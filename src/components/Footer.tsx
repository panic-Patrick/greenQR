import { useSyncExternalStore } from 'react';
import { useTranslation } from 'react-i18next';
import { buttonVariants } from '@/components/ui/button';
import { ImprintModal } from './ImprintModal';
import { PrivacyModal } from './PrivacyModal';

const BUILD_YEAR = new Date().getFullYear();
const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();
const getBuildYear = () => BUILD_YEAR;

export const Footer = () => {
  const { t } = useTranslation();
  // Die Seite wird beim Build vorgerendert; im Browser gilt das aktuelle Jahr.
  const year = useSyncExternalStore(subscribe, getYear, getBuildYear);

  return (
    <footer className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t px-4 py-3 text-xs text-muted-foreground sm:px-8 xl:px-12">
      <p>
        {t('footer.createdBy')}{' '}
        <a
          href="https://me.kaempf.tech"
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ variant: 'link', className: 'px-0' })}
        >
          Patrick Kämpf
        </a>{' '}
        © {year}
      </p>
      <nav className="flex" aria-label="Footer">
        <PrivacyModal />
        <ImprintModal />
      </nav>
    </footer>
  );
};
