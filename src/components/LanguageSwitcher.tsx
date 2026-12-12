import { useTranslation } from 'react-i18next';
import { ToggleSwitch } from './ToggleSwitch';

export const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const isEnglish = i18n.language === 'en';

  return (
    <ToggleSwitch
      isOn={isEnglish}
      onToggle={(on) => i18n.changeLanguage(on ? 'en' : 'de')}
      leftLabel="DE"
      rightLabel="EN"
      aria-label={isEnglish ? 'Zu Deutsch wechseln' : 'Switch to English'}
    />
  );
};
