import type { Metadata, Viewport } from 'next';
import { Archivo, Handjet } from 'next/font/google';
import type { ReactNode } from 'react';
import { siteMeta } from '@/i18n/meta';
import './globals.css';

// next/font lädt die Schriften beim Build und liefert sie vom eigenen Server aus
const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo' });
const handjet = Handjet({ subsets: ['latin'], variable: '--font-handjet' });

export const metadata: Metadata = siteMeta.de;

export const viewport: Viewport = {
  themeColor: '#022c22',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de" className={`dark ${archivo.variable} ${handjet.variable}`}>
      <body>{children}</body>
    </html>
  );
}
