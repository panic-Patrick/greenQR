import { useTranslation } from 'react-i18next';
import type { Language } from '@/i18n/meta';
import { Segmented } from './Segmented';

const languages = [
  { value: 'de', label: 'DE' },
  { value: 'en', label: 'EN' },
] as const;

export const LanguageSwitcher = () => {
  const { t, i18n } = useTranslation();

  return (
    <Segmented<Language>
      label={t('a11y.language')}
      value={i18n.language === 'en' ? 'en' : 'de'}
      onChange={(language) => i18n.changeLanguage(language)}
      options={languages}
    />
  );
};
