import type { WiFiConfig, VCardConfig, EmailConfig } from '@/types/qr';

const DOMAIN = /^[\p{L}\d-]+(\.[\p{L}\d-]+)*\.(\p{L}{2,}|xn--[a-z\d-]+)(:\d+)?([/?#]\S*)?$/iu;
const IPV4 = /^\d{1,3}(\.\d{1,3}){3}(:\d+)?([/?#]\S*)?$/;

/** Ergänzt `https://` nur bei Eingaben, die wie eine Webadresse aussehen. Alles andere bleibt Text. */
export const generateUrlString = (input: string): string => {
  const text = input.trim();
  return DOMAIN.test(text) || IPV4.test(text) ? `https://${text}` : text;
};

const escapeWiFi = (text: string): string => text.replace(/[,;:"\\]/g, '\\$&');

export const generateWiFiString = ({ ssid, password, security, hidden }: WiFiConfig): string => {
  if (!ssid.trim()) return '';

  // Ein zuvor eingegebenes Passwort darf bei offenen Netzen nicht im Code landen
  const passwordPart = security === 'nopass' ? '' : `P:${escapeWiFi(password)};`;
  return `WIFI:T:${security};S:${escapeWiFi(ssid)};${passwordPart}${hidden ? 'H:true;' : ''};`;
};

const escapeVCard = (text: string): string =>
  text.trim().replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/[,;]/g, '\\$&');

const PREFIXES: Record<VCardConfig['titleType'], string> = {
  none: '',
  dr: 'Dr.',
  prof: 'Prof.',
  profdr: 'Prof. Dr.',
};

export const hasVCardName = ({ firstName, lastName, organization }: VCardConfig): boolean =>
  [firstName, lastName, organization].some((value) => value.trim());

/** vCard 3.0 nach RFC 2426 */
export const generateVCardString = (config: VCardConfig): string => {
  if (!hasVCardName(config)) return '';

  const { firstName, lastName, organization, department, title, alternativeName, notes, phones, emails } = config;
  const { address, city, state, zip, country } = config;

  const hasPerson = Boolean(firstName.trim() || lastName.trim());
  const prefix = hasPerson ? PREFIXES[config.titleType] : '';
  // FN ist Pflicht; ohne Person steht dort die Firma
  const fullName = hasPerson
    ? [prefix, firstName.trim(), lastName.trim()].filter(Boolean).join(' ')
    : organization;

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${[lastName, firstName, '', prefix, ''].map(escapeVCard).join(';')}`,
    `FN:${escapeVCard(fullName)}`,
  ];

  if (department.trim()) {
    lines.push(`ORG:${escapeVCard(organization)};${escapeVCard(department)}`);
  } else if (organization.trim()) {
    lines.push(`ORG:${escapeVCard(organization)}`);
  }
  if (title.trim()) lines.push(`TITLE:${escapeVCard(title)}`);
  if (alternativeName.trim()) lines.push(`NICKNAME:${escapeVCard(alternativeName)}`);

  for (const { type, number } of phones) {
    if (number.trim()) lines.push(`TEL;TYPE=${type.toUpperCase()}:${escapeVCard(number)}`);
  }
  for (const email of emails) {
    if (email.trim()) lines.push(`EMAIL;TYPE=INTERNET:${escapeVCard(email)}`);
  }

  const website = config.website.trim();
  if (website) lines.push(`URL:${/^https?:\/\//i.test(website) ? website : `https://${website}`}`);

  const addressParts = [address, city, state, zip, country];
  if (addressParts.some((part) => part.trim())) {
    // Die ersten beiden Teile (Postfach, Adresszusatz) bleiben leer
    lines.push(`ADR;TYPE=${config.addressType.toUpperCase()}:;;${addressParts.map(escapeVCard).join(';')}`);
  }

  if (notes.trim()) lines.push(`NOTE:${escapeVCard(notes)}`);
  lines.push('END:VCARD');

  return `${lines.join('\r\n')}\r\n`;
};

/** mailto-Link nach RFC 6068: Leerzeichen als %20, Zeilenumbrüche als %0D%0A */
export const generateEmailString = ({ to, subject, body }: EmailConfig): string => {
  if (!to.trim()) return '';

  const encode = (text: string) => encodeURIComponent(text.replace(/\r?\n/g, '\r\n'));
  const recipient = encodeURIComponent(to.trim()).replace(/%40/g, '@').replace(/%2B/g, '+');
  const params = [subject && `subject=${encode(subject)}`, body && `body=${encode(body)}`].filter(Boolean);

  return `mailto:${recipient}${params.length ? `?${params.join('&')}` : ''}`;
};
