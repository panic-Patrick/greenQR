import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import Script from 'next/script';
import type { ReactNode } from 'react';
import { siteMeta } from '@/i18n/meta';
import './globals.css';

const ptSans = localFont({ src: '../assets/fonts/ptsans_regular.ttf', variable: '--font-pt-sans' });
const grueneType = localFont({ src: '../assets/fonts/GrueneType.ttf', variable: '--font-gruene-type' });

export const metadata: Metadata = {
  ...siteMeta.de,
  icons: { icon: '/sunflower.svg' },
};

export const viewport: Viewport = {
  themeColor: '#000000',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de" className={`dark ${ptSans.variable} ${grueneType.variable}`} data-scroll-behavior="smooth">
      <body>
        {children}
        <Script
          src="https://analytics.kaempf.dev/script.js"
          data-website-id="5d61e5dc-e562-471d-a6f6-b932c8cdf1b0"
        />
      </body>
    </html>
  );
}
