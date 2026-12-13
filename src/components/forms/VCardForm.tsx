import type { ReactNode } from 'react';
import { PlusIcon, XIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldGroup, FieldLegend, FieldSet } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import type { FieldErrors, PhoneType, VCardConfig } from '@/types/qr';
import { SelectControl, SelectField, TextareaField, TextField } from './FormField';

interface ListFieldProps {
  type: 'tel' | 'email';
  label: string;
  addLabel: string;
  placeholder: string;
  values: string[];
  onChange: (index: number, value: string) => void;
  onAdd: () => void;
  onRemove: (index: number) => void;
  /** Zusätzliche Auswahl vor der Eingabe, z. B. Mobil oder Arbeit. */
  renderType?: (index: number) => ReactNode;
  getError?: (index: number) => string | undefined;
}

/** Liste gleichartiger Eingaben, z. B. mehrere Telefonnummern. */
const ListField = ({ type, label, addLabel, placeholder, values, onChange, onAdd, onRemove, renderType, getError }: ListFieldProps) => {
  const { t } = useTranslation();

  return (
    <FieldSet>
      <FieldLegend variant="label">{label}</FieldLegend>
      {values.map((value, index) => {
        const error = getError?.(index);
        return (
          <Field key={index} data-invalid={!!error}>
            <div className="flex gap-2">
              {renderType?.(index)}
              <Input
                type={type}
                value={value}
                onChange={(e) => onChange(index, e.target.value)}
                placeholder={placeholder}
                aria-label={`${label} ${index + 1}`}
                aria-invalid={!!error}
              />
              <Button
                variant="outline"
                size="icon"
                onClick={() => onRemove(index)}
                aria-label={t('a11y.removeEntry', { label: `${label} ${index + 1}` })}
              >
                <XIcon aria-hidden="true" />
              </Button>
            </div>
            <FieldError>{error}</FieldError>
          </Field>
        );
      })}
      <Button variant="outline" className="self-start" onClick={onAdd}>
        <PlusIcon data-icon="inline-start" aria-hidden="true" />
        {addLabel}
      </Button>
    </FieldSet>
  );
};

type TextKey = Exclude<keyof VCardConfig, 'phones' | 'emails' | 'titleType' | 'addressType'>;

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

  const { phones, emails } = config;
  const setPhones = (next: VCardConfig['phones']) => onChange({ ...config, phones: next });
  const setEmails = (next: string[]) => onChange({ ...config, emails: next });

  const phoneTypes: { value: PhoneType; label: string }[] = [
    { value: 'cell', label: t('form.vcard.typeCell') },
    { value: 'work', label: t('form.vcard.typeWork') },
    { value: 'home', label: t('form.vcard.typeHome') },
  ];

  return (
    <FieldGroup>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <TextField {...fieldProps('firstName')} error={errors.firstName} />
        <TextField {...fieldProps('lastName')} />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <SelectField
          id="vcard-titleType"
          label={t('form.vcard.titleType')}
          value={config.titleType}
          onValueChange={(titleType) => onChange({ ...config, titleType })}
          items={[
            { value: 'none', label: t('form.vcard.titleTypeNone') },
            { value: 'dr', label: t('form.vcard.titleTypeDr') },
            { value: 'prof', label: t('form.vcard.titleTypeProf') },
            { value: 'profdr', label: t('form.vcard.titleTypeProfDr') },
          ]}
        />
        <TextField {...fieldProps('alternativeName')} />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <TextField {...fieldProps('organization')} />
        <TextField {...fieldProps('department')} />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <TextField {...fieldProps('title')} />
        <TextField {...fieldProps('website')} type="url" error={errors.website} />
      </div>

      <ListField
        type="tel"
        label={t('form.vcard.phone')}
        addLabel={t('form.vcard.addPhone')}
        placeholder={t('form.vcard.phonePlaceholder')}
        values={phones.map(({ number }) => number)}
        onChange={(index, number) => setPhones(phones.map((phone, i) => (i === index ? { ...phone, number } : phone)))}
        onAdd={() => setPhones([...phones, { type: 'cell', number: '' }])}
        onRemove={(index) => setPhones(phones.filter((_, i) => i !== index))}
        renderType={(index) => (
          <SelectControl
            aria-label={t('form.vcard.phoneType', { number: index + 1 })}
            value={phones[index].type}
            onValueChange={(type) => setPhones(phones.map((phone, i) => (i === index ? { ...phone, type } : phone)))}
            items={phoneTypes}
          />
        )}
      />
      <ListField
        type="email"
        label={t('form.vcard.email')}
        addLabel={t('form.vcard.addEmail')}
        placeholder={t('form.vcard.emailPlaceholder')}
        values={emails}
        onChange={(index, email) => setEmails(emails.map((value, i) => (i === index ? email : value)))}
        onAdd={() => setEmails([...emails, ''])}
        onRemove={(index) => setEmails(emails.filter((_, i) => i !== index))}
        getError={(index) => errors[`emails.${index}`]}
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <SelectField
          id="vcard-addressType"
          label={t('form.vcard.addressType')}
          value={config.addressType}
          onValueChange={(addressType) => onChange({ ...config, addressType })}
          items={[
            { value: 'home', label: t('form.vcard.typeHome') },
            { value: 'work', label: t('form.vcard.typeWork') },
          ]}
        />
        <TextField {...fieldProps('address')} />
      </div>

      <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
        <TextField {...fieldProps('city')} />
        <TextField {...fieldProps('state')} />
        <TextField {...fieldProps('zip')} />
        <TextField {...fieldProps('country')} />
      </div>

      <TextareaField {...fieldProps('notes')} rows={3} />
    </FieldGroup>
  );
};
