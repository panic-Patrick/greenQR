# Anleitung: GreenQR für eine eigene Seite anpassen

[English](GUIDE.md) | **Deutsch**

## 1. Impressum und Datenschutz

Beide Texte stehen fest im Code und müssen zu euch als Betreiber passen.

- **Impressum:** `src/components/ImprintModal.tsx` (Name, vollständige Anschrift, Kontakt)
- **Datenschutzerklärung:** `src/components/PrivacyModal.tsx` (Verantwortlicher, Hosting und Aufsichtsbehörde)
- **Name in der Fußzeile:** `src/components/Footer.tsx`

## 2. Name und Texte

- **Texte der Oberfläche:** `src/i18n/locales/de.json` und `src/i18n/locales/en.json`
- **Seitentitel und Beschreibung:** `src/i18n/meta.ts`

## 3. Farben, Schriften und Favicon

- **Farben:** die Variablen unter `:root` in `src/app/globals.css`
- **Schriften:** `src/app/layout.tsx`. Sie werden beim Build geladen und vom eigenen Server ausgeliefert.
- **Favicon:** `src/app/icon.png`

## 4. Auswählbare Icons

Die Icons kommen aus Font Awesome. In `src/components/iconOptions.ts` importiert ihr ein weiteres Icon und ergänzt es in der Liste.

## 5. Lokal starten und veröffentlichen

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # statische Dateien in out/
```

Den Inhalt von `out/` ladet ihr auf euren Webspace. Für den Build ist eine Internetverbindung nötig, weil dabei die Schriften geladen werden.
