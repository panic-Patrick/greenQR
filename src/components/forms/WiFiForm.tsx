import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Checkbox } from '@/components/ui/checkbox';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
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
    <div className="space-y-4">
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
        <Field>
          <FieldLabel htmlFor="wifi-password">{t('form.wifi.password')} *</FieldLabel>
          <InputGroup className="h-12">
            <InputGroupInput
              id="wifi-password"
              type={showPassword ? 'text' : 'password'}
              value={config.password}
              onChange={(e) => onChange({ ...config, password: e.target.value })}
              placeholder={t('form.wifi.passwordPlaceholder')}
              aria-invalid={!!errors.password}
              aria-describedby={errors.password ? 'wifi-password-error' : undefined}
              className="h-full px-4 md:text-base"
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                size="icon-sm"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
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
    </div>
  );
};
