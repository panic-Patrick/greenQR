import { useTranslation } from 'react-i18next';
import { TextField } from './FormField';

interface URLFormProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export const URLForm = ({ value, onChange, error }: URLFormProps) => {
  const { t } = useTranslation();

  return (
    <TextField
      id="url"
      autoCapitalize="none"
      label={t('form.urlLabel')}
      value={value}
      onValueChange={onChange}
      placeholder={t('form.urlPlaceholder')}
      error={error}
      required
    />
  );
};
