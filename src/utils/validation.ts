import type { EmailConfig, FieldErrors, VCardConfig, WiFiConfig } from '@/types/qr';
import { hasVCardName } from './qrGenerators';

const IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/svg+xml'];
const MAX_IMAGE_SIZE = 50 * 1024 * 1024; // 50MB

export const isValidUrl = (url: string): boolean => {
  if (!url.trim()) return false;
  return URL.canParse(/^https?:/i.test(url) ? url : `https://${url}`);
};

export const isValidEmail = (email: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const isValidHexColor = (hex: string): boolean => /^#[0-9a-fA-F]{6}$/.test(hex);

/** Prüft, ob der Text in den größten QR-Code (Version 40) mit Fehlerkorrektur H passt. */
export const fitsInQrCode = (text: string): boolean => {
  if (/^\d*$/.test(text)) return text.length <= 3057;
  if (/^[0-9A-Z $%*+./:-]*$/.test(text)) return text.length <= 1852;
  return new TextEncoder().encode(text).length <= 1273;
};

/** Liefert den Übersetzungsschlüssel des Fehlers oder `null`, wenn die Datei in Ordnung ist. */
export const validateImageFile = (file: File): string | null => {
  if (!IMAGE_TYPES.includes(file.type)) return 'validation.invalidFileType';
  if (file.size > MAX_IMAGE_SIZE) return 'validation.fileTooLarge';
  return null;
};

export const validateUrl = (url: string): FieldErrors => {
  if (!url.trim()) return { url: 'validation.required' };
  if (/^https?:\/\//i.test(url.trim()) && !isValidUrl(url.trim())) return { url: 'validation.invalidUrl' };
  return {};
};

/** WPA verlangt 8 bis 63 ASCII-Zeichen oder einen Schlüssel aus 64 Hex-Ziffern. */
const isValidWpaPassword = (password: string): boolean =>
  /^[\x20-\x7e]{8,63}$/.test(password) || /^[0-9a-f]{64}$/i.test(password);

export const validateWiFiConfig = (config: WiFiConfig): FieldErrors => {
  const errors: FieldErrors = {};

  if (!config.ssid.trim()) {
    errors.ssid = 'validation.wifi.ssidRequired';
  }

  if (config.security !== 'nopass' && !config.password.trim()) {
    errors.password = 'validation.wifi.passwordRequired';
  } else if (config.security === 'WPA' && !isValidWpaPassword(config.password)) {
    errors.password = 'validation.wifi.passwordLength';
  }

  return errors;
};

export const validateVCardConfig = (config: VCardConfig): FieldErrors => {
  const errors: FieldErrors = {};

  if (!hasVCardName(config)) {
    errors.firstName = 'validation.vcard.nameRequired';
  }

  config.emails.forEach((email, index) => {
    if (email.trim() && !isValidEmail(email.trim())) {
      errors[`emails.${index}`] = 'validation.vcard.invalidEmail';
    }
  });

  if (config.website && !isValidUrl(config.website)) {
    errors.website = 'validation.vcard.invalidWebsite';
  }

  return errors;
};

export const validateEmailConfig = (config: EmailConfig): FieldErrors => {
  if (!config.to.trim()) return { to: 'validation.email.recipientRequired' };
  if (!isValidEmail(config.to.trim())) return { to: 'validation.email.invalidRecipient' };
  return {};
};
