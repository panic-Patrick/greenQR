import { EyeIcon, EyeOffIcon } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Checkbox } from '@/components/ui/checkbox';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group';
import type { FieldErrors, WiFiConfig } from '@/types/qr';
import { SelectField, TextField } from './FormField';

interface WiFiFormProps {
  config: WiFiConfig;
  onChange: (config: WiFiConfig) => void;
  errors: FieldErrors;
}

export const WiFiForm = ({ config, onChange, errors }: WiFiFormProps) => {
  const { t } = useTranslation();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <FieldGroup>
      <TextField
        id="wifi-ssid"
        label={`${t('form.wifi.ssid')} *`}
        value={config.ssid}
        onValueChange={(ssid) => onChange({ ...config, ssid })}
        placeholder={t('form.wifi.ssidPlaceholder')}
        error={errors.ssid}
      />

      <SelectField
        id="wifi-security"
        label={t('form.wifi.security')}
        value={config.security}
        onValueChange={(security) => onChange({ ...config, security })}
        items={[
          { value: 'WPA', label: t('form.wifi.wpa') },
          { value: 'WEP', label: t('form.wifi.wep') },
          { value: 'nopass', label: t('form.wifi.nopass') },
        ]}
      />

      {config.security !== 'nopass' && (
        <Field data-invalid={!!errors.password}>
          <FieldLabel htmlFor="wifi-password">{t('form.wifi.password')} *</FieldLabel>
          <InputGroup>
            <InputGroupInput
              id="wifi-password"
              type={showPassword ? 'text' : 'password'}
              value={config.password}
              onChange={(e) => onChange({ ...config, password: e.target.value })}
              placeholder={t('form.wifi.passwordPlaceholder')}
              aria-invalid={!!errors.password}
              aria-describedby={errors.password ? 'wifi-password-error' : undefined}
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                size="icon-xs"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={t(showPassword ? 'a11y.hidePassword' : 'a11y.showPassword')}
              >
                {showPassword ? <EyeOffIcon /> : <EyeIcon />}
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
          <FieldError id="wifi-password-error">{errors.password}</FieldError>
        </Field>
      )}

      <Field orientation="horizontal">
        <Checkbox
          id="wifi-hidden"
          checked={config.hidden}
          onCheckedChange={(hidden) => onChange({ ...config, hidden })}
        />
        <FieldLabel htmlFor="wifi-hidden">{t('form.wifi.hidden')}</FieldLabel>
      </Field>
    </FieldGroup>
  );
};
