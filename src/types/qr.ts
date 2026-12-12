export type QRType = 'url' | 'wifi' | 'vcard' | 'email';
export type QRBodyShape = 'square' | 'dots' | 'rounded' | 'extra-rounded' | 'classy' | 'classy-rounded';
export type QREyeShape = 'square' | 'circle' | 'extra-rounded' | 'classy' | 'classy-rounded' | 'dot';

export interface WiFiConfig {
  ssid: string;
  password: string;
  security: 'WPA' | 'WEP' | 'nopass';
  hidden: boolean;
}

export interface VCardConfig {
  firstName: string;
  lastName: string;
  organization: string;
  title: string;
  titleType: 'mr' | 'mrs' | 'ms' | 'dr' | 'prof' | 'none';
  department: string;
  alternativeName: string;
  notes: string;
  phones: string[];
  emails: string[];
  website: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface EmailConfig {
  to: string;
  subject: string;
  body: string;
}

/** Fehlermeldungen je Feld, als Übersetzungsschlüssel bzw. übersetzter Text. */
export type FieldErrors = Record<string, string>;
