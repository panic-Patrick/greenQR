export type Language = 'de' | 'en';

export const siteMeta: Record<Language, { title: string; description: string; keywords: string }> = {
  de: {
    title: 'GreenQR - Erstellen Sie schöne QR-Codes',
    description:
      'GreenQR - Professioneller QR-Code Generator mit benutzerdefinierten Logos, Farben und Dark Mode Unterstützung',
    keywords: 'QR-Code, Generator, benutzerdefiniertes Logo, Farben, Download, professionell',
  },
  en: {
    title: 'GreenQR - Create Beautiful QR Codes',
    description: 'GreenQR - Professional QR Code Generator with custom logos, colors, and dark mode support',
    keywords: 'QR code, generator, custom logo, colors, download, professional',
  },
};
