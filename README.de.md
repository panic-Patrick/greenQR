# GreenQR

[English](README.md) | **Deutsch**

[![CI](https://github.com/panic-Patrick/greenQR/actions/workflows/ci.yml/badge.svg)](https://github.com/panic-Patrick/greenQR/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/panic-Patrick/greenQR)](https://github.com/panic-Patrick/greenQR/releases)
[![Lizenz: GPL v3](https://img.shields.io/badge/Lizenz-GPLv3-34d399)](LICENSE)

QR-Codes für Links, WLAN, Kontakte und E-Mails gestalten und als PNG, JPG oder SVG herunterladen. GreenQR läuft vollständig im Browser: ohne Konto, ohne Tracking, und die Eingaben verlassen das Gerät nicht.

![GreenQR mit Formularen links und der Vorschau eines QR-Codes rechts](docs/screenshot.png)

## Funktionen

**Inhalte**

- URL oder Text
- WLAN-Zugang (WPA/WPA2/WPA3, WEP oder offen, auch versteckte Netze)
- Kontakt als vCard 3.0, auch mit mehreren Telefonnummern (mobil, Arbeit, privat) und E-Mail-Adressen
- E-Mail mit Empfänger, Betreff und Nachricht

**Gestaltung**

- 11 Formen für Module, 14 für Eckrahmen und 15 für Eckpunkte
- Einfarbig oder mit linearem oder radialem Verlauf
- Freie Hintergrundfarbe oder transparent (PNG und SVG)
- Rahmen mit eigenem Text: Banner, Ticket, Sprechblase oder Linie
- Logo in der Mitte: 40 Icons zur Auswahl oder eigene Datei (PNG, JPG, SVG)
- Warnung, wenn sich Code und Hintergrund zu ähnlich sind

Die Oberfläche gibt es auf Deutsch und Englisch.

> [!TIP]
> Auffällige Formen, große Logos und helle Codes auf dunklem Grund liest nicht jeder Scanner. Testen Sie den Code mit dem Handy, bevor Sie ihn drucken.

## Auf dem eigenen Webspace betreiben

1. `greenqr-vX.Y.Z.zip` aus dem [neuesten Release](https://github.com/panic-Patrick/greenQR/releases/latest) herunterladen.
2. Den Inhalt in das Hauptverzeichnis einer Domain oder Subdomain hochladen.

Es sind statische Dateien, ein Node.js-Server ist nicht nötig.

> [!IMPORTANT]
> Impressum und Datenschutzerklärung im Release gelten für die ursprüngliche Seite. Für eine eigene Seite müssen Sie beide anpassen und selbst bauen. Wie das geht, steht in der [Anleitung](ANLEITUNG.md).

## Entwicklung

Voraussetzung ist Node.js ab Version 24.

```bash
git clone https://github.com/panic-Patrick/greenQR.git
cd greenQR
npm install
npm run dev
```

Die App läuft dann unter http://localhost:3000.

| Befehl | Zweck |
|---|---|
| `npm run dev` | Entwicklungsserver starten |
| `npm run build` | Statische Seite in `out/` erzeugen (lädt dabei die Schriften, braucht also Internet) |
| `npm run preview` | Gebaute Seite lokal ansehen |
| `npm run lint` | Code mit ESLint prüfen |
| `npm run typecheck` | Typen prüfen |
| `npm test` | Tests ausführen |

### Aufbau

```
src/
├── app/            # Layout, Seite und Theme (globals.css)
├── components/     # Oberfläche, Einstieg ist QRGenerator.tsx
│   ├── forms/      # Formulare je Inhaltstyp
│   └── ui/         # shadcn/ui-Komponenten
├── i18n/           # Übersetzungen und Meta-Texte
├── types/          # Gemeinsame Typen
└── utils/          # QR-Inhalte, Logos, Farben, Prüfungen
```

Verwendet werden Next.js 16, React 19, TypeScript, Tailwind CSS 4, shadcn/ui und [@lglab/react-qr-code](https://github.com/LGLabGreg/react-qr-code).

### Release veröffentlichen

Im eigenen Branch die Version erhöhen und mit den übrigen Änderungen committen:

```bash
npm version minor --no-git-tag-version   # oder patch bzw. major
```

Nach dem Merge in `main` prüft der [Release-Workflow](.github/workflows/release.yml), ob es für diese Version schon einen Tag gibt. Falls nicht, prüft und baut er die Seite und legt den Tag und ein GitHub-Release mit ZIP-Datei und Änderungsliste an. Merges ohne neue Version erzeugen kein Release. Versionen wie `1.2.0-beta.1` werden als Vorabversion markiert.

## Mitmachen

Fehler und Ideen gerne als [Issue](https://github.com/panic-Patrick/greenQR/issues) melden, bei Fehlern am besten mit Browser, Betriebssystem und den Schritten zum Nachstellen. Pull Requests sind willkommen. Lint, Typen, Tests, Build und neue Abhängigkeiten werden dort automatisch geprüft.

## Lizenz

Copyright © 2025–2026 Patrick Kämpf

GreenQR ist freie Software. Sie dürfen das Programm unter den Bedingungen der [GNU General Public License](LICENSE), Version 3 oder (nach Ihrer Wahl) jeder späteren Version, weitergeben und verändern (`GPL-3.0-or-later`). Es wird ohne jede Gewährleistung bereitgestellt.

Über einen Hinweis auf den Urheber, etwa im Footer oder in der Dokumentation, freuen wir uns. Das ist eine Bitte, keine Lizenzbedingung.

Die auswählbaren Logos stammen aus [Font Awesome Free](https://fontawesome.com/) (Icons: CC BY 4.0), die Icons der Oberfläche aus [Lucide](https://lucide.dev/). Markenlogos gehören den jeweiligen Inhabern.
