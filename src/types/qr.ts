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
