import { useTranslation } from 'react-i18next';
import { FieldGroup } from '@/components/ui/field';
import type { EmailConfig, FieldErrors } from '@/types/qr';
import { TextareaField, TextField } from './FormField';

interface EmailFormProps {
  config: EmailConfig;
  onChange: (config: EmailConfig) => void;
  errors: FieldErrors;
}

export const EmailForm = ({ config, onChange, errors }: EmailFormProps) => {
  const { t } = useTranslation();

  return (
    <FieldGroup>
      <TextField
        id="email-to"
        type="email"
        label={`${t('form.email.to')} *`}
        value={config.to}
        onValueChange={(to) => onChange({ ...config, to })}
        placeholder={t('form.email.toPlaceholder')}
        error={errors.to}
      />
      <TextField
        id="email-subject"
        label={t('form.email.subject')}
        value={config.subject}
        onValueChange={(subject) => onChange({ ...config, subject })}
        placeholder={t('form.email.subjectPlaceholder')}
      />
      <TextareaField
        id="email-body"
        label={t('form.email.body')}
        value={config.body}
        onValueChange={(body) => onChange({ ...config, body })}
        placeholder={t('form.email.bodyPlaceholder')}
        rows={4}
      />
    </FieldGroup>
  );
};
