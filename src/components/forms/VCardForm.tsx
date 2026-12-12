import { PlusIcon, XIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldGroup, FieldLegend, FieldSet } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import type { FieldErrors, VCardConfig } from '@/types/qr';
import { SelectField, TextareaField, TextField } from './FormField';

interface ListFieldProps {
  type: 'tel' | 'email';
  label: string;
  addLabel: string;
  placeholder: string;
  values: string[];
  onChange: (values: string[]) => void;
  getError?: (index: number) => string | undefined;
}

/** Liste gleichartiger Eingaben, z. B. mehrere Telefonnummern. */
const ListField = ({ type, label, addLabel, placeholder, values, onChange, getError }: ListFieldProps) => {
  const { t } = useTranslation();

  return (
    <FieldSet>
      <FieldLegend variant="label">{label}</FieldLegend>
      {values.map((value, index) => {
        const error = getError?.(index);
        return (
          <Field key={index} data-invalid={!!error}>
            <div className="flex gap-2">
              <Input
                type={type}
                value={value}
                onChange={(e) => onChange(values.map((v, i) => (i === index ? e.target.value : v)))}
                placeholder={placeholder}
                aria-label={`${label} ${index + 1}`}
                aria-invalid={!!error}
              />
              <Button
                variant="outline"
                size="icon"
                onClick={() => onChange(values.filter((_, i) => i !== index))}
                aria-label={t('a11y.removeEntry', { label: `${label} ${index + 1}` })}
              >
                <XIcon aria-hidden="true" />
              </Button>
            </div>
            <FieldError>{error}</FieldError>
          </Field>
        );
      })}
      <Button variant="outline" className="self-start" onClick={() => onChange([...values, ''])}>
        <PlusIcon data-icon="inline-start" aria-hidden="true" />
        {addLabel}
      </Button>
    </FieldSet>
  );
};

type TextKey = Exclude<keyof VCardConfig, 'phones' | 'emails' | 'titleType'>;

interface VCardFormProps {
  config: VCardConfig;
  onChange: (config: VCardConfig) => void;
  errors: FieldErrors;
}

export const VCardForm = ({ config, onChange, errors }: VCardFormProps) => {
  const { t } = useTranslation();

  const fieldProps = (field: TextKey) => ({
    id: `vcard-${field}`,
    label: t(`form.vcard.${field}`),
    placeholder: t(`form.vcard.${field}Placeholder`),
    value: config[field],
    onValueChange: (value: string) => onChange({ ...config, [field]: value }),
  });

  return (
    <FieldGroup>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <TextField {...fieldProps('firstName')} />
        <TextField {...fieldProps('lastName')} />
      </div>

      <SelectField
        id="vcard-titleType"
        label={t('form.vcard.titleType')}
        value={config.titleType}
        onValueChange={(titleType) => onChange({ ...config, titleType })}
        items={[
          { value: 'none', label: t('form.vcard.titleTypeNone') },
          { value: 'mr', label: t('form.vcard.titleTypeMr') },
          { value: 'mrs', label: t('form.vcard.titleTypeMrs') },
          { value: 'ms', label: t('form.vcard.titleTypeMs') },
          { value: 'dr', label: t('form.vcard.titleTypeDr') },
          { value: 'prof', label: t('form.vcard.titleTypeProf') },
        ]}
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <TextField {...fieldProps('organization')} />
        <TextField {...fieldProps('department')} />
      </div>

      <TextField {...fieldProps('title')} />
      <TextField {...fieldProps('alternativeName')} />
      <TextareaField {...fieldProps('notes')} rows={3} />

      <ListField
        type="tel"
        label={t('form.vcard.phone')}
        addLabel={t('form.vcard.addPhone')}
        placeholder={t('form.vcard.phonePlaceholder')}
        values={config.phones}
        onChange={(phones) => onChange({ ...config, phones })}
      />
      <ListField
        type="email"
        label={t('form.vcard.email')}
        addLabel={t('form.vcard.addEmail')}
        placeholder={t('form.vcard.emailPlaceholder')}
        values={config.emails}
        onChange={(emails) => onChange({ ...config, emails })}
        getError={(index) => errors[`emails.${index}`]}
      />

      <TextField {...fieldProps('website')} type="url" error={errors.website} />
      <TextField {...fieldProps('address')} />

      <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
        <TextField {...fieldProps('city')} />
        <TextField {...fieldProps('state')} />
        <TextField {...fieldProps('zip')} />
        <TextField {...fieldProps('country')} />
      </div>
    </FieldGroup>
  );
};
