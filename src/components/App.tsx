'use client';

import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import '@/i18n/config';
import { siteMeta } from '@/i18n/meta';
import { Footer } from './Footer';
import { QRGenerator } from './QRGenerator';

export function App() {
  const { t, i18n } = useTranslation();
  const language = i18n.language === 'en' ? 'en' : 'de';

  // Dokumentsprache und Meta-Tags folgen der gewählten Sprache
  useEffect(() => {
    const { title, description, keywords } = siteMeta[language];
    document.documentElement.lang = language;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[name="keywords"]')?.setAttribute('content', keywords);
  }, [language]);

  return (
    <div className="flex min-h-dvh flex-col lg:h-dvh">
      <a
        href="#main-content"
        className="sr-only z-50 bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-0 focus:left-0"
      >
        {t('a11y.skip')}
      </a>
      <QRGenerator />
      <Footer />
    </div>
  );
}
