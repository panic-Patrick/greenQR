import { useSyncExternalStore } from 'react';
import { useTranslation } from 'react-i18next';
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
    <footer className="mt-8 w-full border-t py-4">
      <nav className="flex justify-center gap-2" aria-label="Footer Navigation">
        <PrivacyModal />
        <ImprintModal />
      </nav>
      <p className="mt-4 text-center text-sm text-muted-foreground">
        {t('footer.createdBy')}{' '}
        <a
          href="https://me.kaempf.tech"
          target="_blank"
          rel="noopener noreferrer"
          className="underline transition-colors hover:text-foreground"
        >
          Patrick Kämpf
        </a>{' '}
        © {year}
      </p>
    </footer>
  );
};
