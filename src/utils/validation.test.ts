import { describe, expect, it } from 'vitest';
import { validateEmailConfig, validateUrl, validateWiFiConfig } from './validation';

describe('validateWiFiConfig', () => {
  const check = (password: string, security: 'WPA' | 'WEP' | 'nopass' = 'WPA') =>
    validateWiFiConfig({ ssid: 'Netz', password, security, hidden: false }).password;

  it('verlangt bei WPA 8 bis 63 Zeichen oder 64 Hex-Ziffern', () => {
    expect(check('a'.repeat(7))).toBe('validation.wifi.passwordLength');
    expect(check('a'.repeat(8))).toBeUndefined();
    expect(check('a'.repeat(63))).toBeUndefined();
    expect(check('a'.repeat(64))).toBeUndefined();
    expect(check('z'.repeat(64))).toBe('validation.wifi.passwordLength');
    expect(check('')).toBe('validation.wifi.passwordRequired');
  });

  it('prüft das Passwort bei offenen Netzen nicht', () => {
    expect(check('', 'nopass')).toBeUndefined();
  });
});

describe('validateUrl', () => {
  it('lässt Text zu und meldet kaputte Webadressen', () => {
    expect(validateUrl('http ist ein Protokoll')).toEqual({});
    expect(validateUrl('https://')).toEqual({ url: 'validation.invalidUrl' });
    expect(validateUrl(' ')).toEqual({ url: 'validation.required' });
  });
});

describe('validateEmailConfig', () => {
  it('prüft den Empfänger', () => {
    expect(validateEmailConfig({ to: 'a@b.de', subject: '', body: '' })).toEqual({});
    expect(validateEmailConfig({ to: 'a@b', subject: '', body: '' })).toEqual({ to: 'validation.email.invalidRecipient' });
  });
});
