# Guide: adapting GreenQR for your own site

**English** | [Deutsch](ANLEITUNG.md)

## 1. Legal notice and privacy policy

Both texts are part of the code, are written in German and must match you as the operator.

- **Legal notice:** `src/components/ImprintModal.tsx` (name, full address, contact)
- **Privacy policy:** `src/components/PrivacyModal.tsx` (controller, hosting and supervisory authority)
- **Name in the footer:** `src/components/Footer.tsx`

## 2. Name and texts

- **Interface texts:** `src/i18n/locales/de.json` and `src/i18n/locales/en.json`
- **Page title and description:** `src/i18n/meta.ts`

## 3. Colors, fonts and favicon

- **Colors:** the variables under `:root` in `src/app/globals.css`
- **Fonts:** `src/app/layout.tsx`. They are downloaded during the build and served from your own server.
- **Favicon:** `src/app/icon.png`

## 4. Selectable icons

The icons come from Font Awesome. To add one, import it in `src/components/iconOptions.ts` and add it to the list.

## 5. Run locally and publish

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static files in out/
```

Upload the contents of `out/` to your web host. The build needs an internet connection because it downloads the fonts.
