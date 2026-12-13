import { describe, expect, it } from 'vitest';
import type { VCardConfig, WiFiConfig } from '@/types/qr';
import { generateEmailString, generateUrlString, generateVCardString, generateWiFiString } from './qrGenerators';

const BACKSLASH = String.fromCharCode(92);

/** Entfernt die Maskierung so, wie es ein Scanner tut. */
const unescape = (text: string): string => {
  let result = '';
  for (let i = 0; i < text.length; i++) result += text[i] === BACKSLASH ? text[++i] : text[i];
  return result;
};

const trickyTexts = [`a${BACKSLASH}b`, `ende${BACKSLASH}`, `a${BACKSLASH};H:true`, 'a;b,c:d"e', 'Café ☕'];

describe('generateUrlString', () => {
  it.each(['example.com', 'münchen.de/a?b=1', '192.168.0.1:80'])('ergänzt https:// bei %s', (input) => {
    expect(generateUrlString(input)).toBe(`https://${input}`);
  });

  it.each(['http://example.com', 'Hallo Welt', 'Nr. 5', '3.14', 'tel:+491711', 'mailto:a@b.de', 'a@b.de', ''])(
    'lässt "%s" unverändert',
    (input) => {
      expect(generateUrlString(input)).toBe(input);
    },
  );
});

describe('generateWiFiString', () => {
  const wifi: WiFiConfig = { ssid: 'Netz', password: 'geheim123', security: 'WPA', hidden: false };

  it('erzeugt das übliche Format', () => {
    expect(generateWiFiString(wifi)).toBe('WIFI:T:WPA;S:Netz;P:geheim123;;');
    expect(generateWiFiString({ ...wifi, hidden: true })).toBe('WIFI:T:WPA;S:Netz;P:geheim123;H:true;;');
  });

  it('gibt bei offenen Netzen kein Passwort weiter', () => {
    expect(generateWiFiString({ ...wifi, security: 'nopass' })).toBe('WIFI:T:nopass;S:Netz;;');
  });

  it.each(trickyTexts)('maskiert Sonderzeichen: %s', (password) => {
    const escaped = generateWiFiString({ ...wifi, password }).slice('WIFI:T:WPA;S:Netz;P:'.length, -2);
    expect(unescape(escaped)).toBe(password);
    // Unmaskierte Trennzeichen würden das Feld vorzeitig beenden
    expect(escaped.replaceAll(/[^]/g, (char, i: number) => (escaped[i - 1] === BACKSLASH ? '' : char))).not.toMatch(/[;,:"]/);
  });

  it('bleibt ohne Netzwerknamen leer', () => {
    expect(generateWiFiString({ ...wifi, ssid: ' ' })).toBe('');
  });
});

describe('generateVCardString', () => {
  const empty: VCardConfig = {
    firstName: '',
    lastName: '',
    organization: '',
    title: '',
    titleType: 'none',
    department: '',
    alternativeName: '',
    notes: '',
    phones: [{ type: 'cell', number: '' }],
    emails: [''],
    website: '',
    addressType: 'home',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: '',
  };

  it('erzeugt eine vollständige vCard 3.0', () => {
    const vcard = generateVCardString({
      ...empty,
      firstName: 'Jörg',
      lastName: 'Müller',
      titleType: 'dr',
      organization: 'ACME',
      department: 'IT',
      title: 'Leitung',
      notes: 'Zeile 1\nZeile 2',
      phones: [
        { type: 'cell', number: '+49 171 1' },
        { type: 'work', number: '+49 30 2' },
      ],
      emails: ['a@b.de'],
      website: 'b.de',
      addressType: 'work',
      address: 'Weg 1',
      city: 'Ort',
      state: 'NRW',
      zip: '12345',
      country: 'Deutschland',
    });

    expect(vcard.split('\r\n')).toEqual([
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:Müller;Jörg;;Dr.;',
      'FN:Dr. Jörg Müller',
      'ORG:ACME;IT',
      'TITLE:Leitung',
      'TEL;TYPE=CELL:+49 171 1',
      'TEL;TYPE=WORK:+49 30 2',
      'EMAIL;TYPE=INTERNET:a@b.de',
      'URL:https://b.de',
      'ADR;TYPE=WORK:;;Weg 1;Ort;NRW;12345;Deutschland',
      `NOTE:Zeile 1${BACKSLASH}nZeile 2`,
      'END:VCARD',
      '',
    ]);
  });

  it('nutzt ohne Person die Firma als Namen', () => {
    expect(generateVCardString({ ...empty, organization: 'ACME' })).toContain('\r\nFN:ACME\r\n');
  });

  it('bleibt ohne Namen leer', () => {
    expect(generateVCardString({ ...empty, city: 'Ort' })).toBe('');
  });

  it.each(trickyTexts)('maskiert Sonderzeichen: %s', (lastName) => {
    const line = generateVCardString({ ...empty, lastName }).split('\r\n')[2];
    expect(unescape(line.slice('N:'.length, -';;;;'.length))).toBe(lastName);
  });
});

describe('generateEmailString', () => {
  it('kodiert Leerzeichen und Zeilenumbrüche nach RFC 6068', () => {
    expect(generateEmailString({ to: 'a+x@b.de', subject: 'Hallo & mehr', body: 'Zeile 1\nZeile 2' })).toBe(
      'mailto:a+x@b.de?subject=Hallo%20%26%20mehr&body=Zeile%201%0D%0AZeile%202',
    );
  });

  it('lässt leere Teile weg', () => {
    expect(generateEmailString({ to: 'a@b.de', subject: '', body: '' })).toBe('mailto:a@b.de');
    expect(generateEmailString({ to: '', subject: 'x', body: '' })).toBe('');
  });
});
