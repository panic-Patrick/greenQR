import type {
  DataModulesStyle,
  FinderPatternInnerStyle,
  FinderPatternOuterStyle,
  FrameStyle,
  GradientSettingsType,
} from '@lglab/react-qr-code';

export type QRType = 'url' | 'wifi' | 'vcard' | 'email';

export interface QRShapes {
  module: DataModulesStyle;
  outer: FinderPatternOuterStyle;
  inner: FinderPatternInnerStyle;
}

export interface QRColors {
  fill: 'solid' | GradientSettingsType;
  code: string;
  /** Zweite Farbe des Verlaufs; bei `solid` ohne Wirkung. */
  gradientEnd: string;
  background: string;
  /** Kein Hintergrund; gilt nur für Formate mit Transparenz (PNG, SVG). */
  transparent: boolean;
  icon: string;
}

export interface QRFrame {
  style: 'none' | FrameStyle;
  text: string;
  color: string;
}

export interface Logo {
  /** SVG-Quelltext oder, bei Pixelbildern, eine data-URL. */
  source: string;
  width: number;
  height: number;
}

export interface WiFiConfig {
  ssid: string;
  password: string;
  security: 'WPA' | 'WEP' | 'nopass';
  hidden: boolean;
}

export type PhoneType = 'cell' | 'work' | 'home';

export interface VCardPhone {
  type: PhoneType;
  number: string;
}

export interface VCardConfig {
  firstName: string;
  lastName: string;
  organization: string;
  title: string;
  titleType: 'none' | 'dr' | 'prof' | 'profdr';
  department: string;
  alternativeName: string;
  notes: string;
  phones: VCardPhone[];
  emails: string[];
  website: string;
  addressType: 'work' | 'home';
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
