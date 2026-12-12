# GreenQR - QR Code Generator

Ein moderner, benutzerfreundlicher QR-Code Generator mit umfangreichen Anpassungsmöglichkeiten und mehrsprachiger Unterstützung.

![GreenQR](https://img.shields.io/badge/GreenQR-QR%20Generator-green)
![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-6-blue)
![Next.js](https://img.shields.io/badge/Next.js-16-black)

## ✨ Features

### 🎯 QR-Code Typen
- **URL/Text**: Erstellen Sie QR-Codes für Websites, Links oder beliebigen Text
- **WLAN**: Generieren Sie QR-Codes für WLAN-Netzwerke mit automatischer Konfiguration
- **Kontakt (vCard)**: Erstellen Sie QR-Codes mit vollständigen Kontaktinformationen
- **E-Mail**: Generieren Sie QR-Codes für vorgefertigte E-Mail-Nachrichten

### 🎨 Design & Anpassung
- **Farbanpassung**: Wählen Sie beliebige Farben für Ihren QR-Code
- **Logo-Integration**: Fügen Sie Ihr eigenes Logo oder Icon in die Mitte des QR-Codes ein
- **Vordefinierte Icons**: Große Auswahl an Social Media und anderen Icons
- **SVG-Unterstützung**: Laden Sie eigene SVG-Dateien hoch
- **Logo-Farbanpassung**: Passen Sie die Farbe Ihres Logos individuell an

### 🔧 QR-Code Styling
- **Module**: 11 Formen, z. B. Quadrate, Punkte, Blätter, Linien und Herzen
- **Eckrahmen**: 14 Formen
- **Eckpunkte**: 15 Formen
- **Farbverläufe**: linear oder radial mit zwei Farben
- **Rahmen**: Banner, Ticket, Sprechblase oder Linie mit eigenem Text
- **Hintergrund**: frei wählbare Farbe oder transparent (PNG und SVG)
- **Export**: PNG, JPG und SVG

### 🌐 Mehrsprachigkeit
- **Deutsch** (Standard)
- **Englisch**
- **Sprachumschaltung**: Einfacher Wechsel zwischen Sprachen

### 📱 Benutzerfreundlichkeit
- **Live-Vorschau**: Sofortige Anzeige der Änderungen
- **Drag & Drop**: Einfaches Hochladen von Logos per Drag & Drop
- **Responsive Design**: Optimiert für Desktop, Tablet und Mobile
- **Dunkler Modus**: Angenehme Darstellung bei wenig Licht
- **Barrierefreiheit**: Vollständige Accessibility-Unterstützung

### 🔒 Datenschutz & Sicherheit
- **Lokale Verarbeitung**: Alle Daten werden lokal verarbeitet
- **Keine Server-Speicherung**: Ihre Daten verlassen nie Ihr Gerät
- **Datenschutzerklärung**: Transparente Informationen zur Datenverarbeitung
- **Impressum**: Rechtliche Informationen verfügbar

## 🚀 Installation & Setup

### Voraussetzungen
- Node.js >= 24.0.0
- npm oder yarn

### Installation
```bash
# Repository klonen
git clone [repository-url]
cd QR_code

# Abhängigkeiten installieren
npm install

# Entwicklungsserver starten
npm run dev

# Für Produktion bauen (statische Dateien landen in out/)
npm run build

# Vorschau der Produktionsversion
npm run preview

# Code prüfen
npm run lint
npm run typecheck
```

### Deployment
`npm run build` erzeugt einen statischen Export im Ordner `out/`. Dessen Inhalt kann auf jeden Webspace hochgeladen werden, ein Node.js-Server ist nicht nötig.

## 📋 Verwendung

### 1. QR-Code Typ auswählen
Wählen Sie zwischen URL/Text, WLAN, Kontakt oder E-Mail.

### 2. Daten eingeben
Je nach gewähltem Typ:
- **URL/Text**: Geben Sie die URL oder den Text ein
- **WLAN**: Netzwerkname, Sicherheitstyp und Passwort
- **Kontakt**: Vollständige Kontaktinformationen
- **E-Mail**: Empfänger, Betreff und Nachricht

### 3. Design anpassen
- Wählen Sie eine Farbe für den QR-Code
- Fügen Sie optional ein Logo hinzu
- Passen Sie die QR-Code-Formen an
- Wählen Sie verschiedene Stile für Eckpunkte

### 4. QR-Code herunterladen
Klicken Sie auf "QR-Code als PNG herunterladen" um den fertigen QR-Code zu speichern.

## 🛠️ Technische Details

### Verwendete Technologien
- **Framework**: Next.js 16 (App Router, statischer Export) mit React 19 und TypeScript 6
- **UI-Komponenten**: shadcn/ui auf Basis von Base UI
- **Styling**: Tailwind CSS 4
- **QR-Code Generation**: @lglab/react-qr-code
- **Internationalisierung**: i18next, react-i18next
- **Icons**: Lucide React (Oberfläche), Font Awesome (auswählbare Logos)
- **Schriften**: Archivo und Handjet über `next/font`, beim Build geladen und selbst ausgeliefert

### Projektstruktur
```
src/
├── app/                 # Next.js App Router (Layout, Seite, globals.css)
├── components/          # React-Komponenten
│   ├── ui/             # shadcn/ui-Komponenten
│   ├── forms/          # Formulare für verschiedene QR-Typen
│   ├── QRGenerator.tsx # Hauptkomponente
│   ├── QRCodePreview.tsx # QR-Code Vorschau
│   └── ...
├── i18n/               # Internationalisierung
├── lib/                # shadcn-Hilfsfunktionen
├── types/              # TypeScript Typdefinitionen
└── utils/              # Hilfsfunktionen
```

### Wichtige Komponenten
- `QRGenerator`: Hauptkomponente mit allen Funktionen
- `QRTypeSelector`: Auswahl des QR-Code Typs
- `QRStyleSelector`: Anpassung der QR-Code Formen
- `FrameSelector`: Rahmen mit Text
- `ColorPicker`: Farbauswahl
- `FileUpload`: Logo-Upload
- `QRCodePreview`: Live-Vorschau

## 🎯 QR-Code Typen im Detail

### URL/Text QR-Code
- Unterstützt beliebige URLs und Text
- Automatische URL-Validierung
- Optimiert für verschiedene URL-Längen

### WLAN QR-Code
- **Sicherheitstypen**: WPA/WPA2, WEP, Kein Passwort
- **Versteckte Netzwerke**: Unterstützung für versteckte WLAN-Netze
- **Automatische Konfiguration**: Kompatibel mit allen modernen Geräten

### Kontakt (vCard) QR-Code
- **Persönliche Daten**: Name, Organisation, Titel
- **Kontaktdaten**: Telefon, E-Mail, Website
- **Adressdaten**: Vollständige Adressinformationen
- **Mehrere Kontakte**: Mehrere Telefonnummern und E-Mail-Adressen
- **Anreden**: Herr, Frau, Dr., Prof. etc.

### E-Mail QR-Code
- **Vorgefertigte E-Mails**: Empfänger, Betreff und Nachricht
- **Sofortiges Öffnen**: Direktes Öffnen des E-Mail-Clients
- **Verschiedene E-Mail-Clients**: Kompatibel mit allen gängigen Clients

## 🎨 Design-Features

### Farbanpassung
- Hex-Farben-Unterstützung
- Farbvorschau in Echtzeit
- Kontrastoptimierung für bessere Lesbarkeit

### Logo-Integration
- **Unterstützte Formate**: PNG, JPG, JPEG, SVG
- **Maximale Größe**: 50MB
- **Automatische Skalierung**: Optimale Größe für QR-Code
- **Farbanpassung**: Individuelle Logo-Farben

### QR-Code Styling
- **Formen**: 11 für Module, 14 für Eckrahmen, 15 für Eckpunkte
- **Verläufe und Rahmen**: zwei Farben, fünf Rahmenarten mit eigenem Text
- **Kombinierbar**: Alle Stile können beliebig kombiniert werden

## 🌍 Internationalisierung

### Unterstützte Sprachen
- **Deutsch** (Standard)
- **Englisch**

### Lokalisierte Inhalte
- Alle UI-Texte
- Validierungsmeldungen
- Hilfetexte und Tipps
- Formular-Labels und Platzhalter

## 📱 Responsive Design

### Unterstützte Geräte
- **Desktop**: Optimiert für große Bildschirme
- **Tablet**: Angepasst für mittlere Bildschirme
- **Mobile**: Touch-optimiert für Smartphones

### Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔒 Datenschutz & Sicherheit

### Datenschutz-Features
- **Lokale Verarbeitung**: Keine Datenübertragung an Server
- **Keine Cookies**: Keine Tracking-Cookies
- **Keine Analytics**: Keine Nutzerverfolgung
- **Transparenz**: Vollständige Datenschutzerklärung

### Sicherheitsmaßnahmen
- **Input-Validierung**: Alle Eingaben werden validiert
- **Datei-Validierung**: Sichere Datei-Uploads
- **XSS-Schutz**: Schutz vor Cross-Site-Scripting
- **CSRF-Schutz**: Schutz vor Cross-Site-Request-Forgery

## 🚀 Performance

### Optimierungen
- **Debouncing**: Verzögerte QR-Code-Generierung für bessere Performance
- **Lazy Loading**: Komponenten werden bei Bedarf geladen
- **Memoization**: React.memo für optimierte Re-Renders
- **Code Splitting**: Automatische Code-Aufteilung

### Browser-Unterstützung
- **Chrome**: >= 111
- **Firefox**: >= 128
- **Safari**: >= 16.4
- **Edge**: >= 111

## 🤝 Beitragen

### Entwicklung
1. Fork des Repositories
2. Feature-Branch erstellen (`git checkout -b feature/AmazingFeature`)
3. Änderungen committen (`git commit -m 'Add some AmazingFeature'`)
4. Branch pushen (`git push origin feature/AmazingFeature`)
5. Pull Request erstellen

### Bug Reports
Bitte erstellen Sie ein Issue mit:
- Beschreibung des Problems
- Schritte zur Reproduktion
- Erwartetes vs. tatsächliches Verhalten
- Browser und Betriebssystem

## 📄 Lizenz

Copyright © 2025–2026 Patrick Kämpf

GreenQR ist freie Software. Sie dürfen das Programm unter den Bedingungen der [GNU General Public License](LICENSE), Version 3 oder (nach Ihrer Wahl) jeder späteren Version, weitergeben und verändern (`GPL-3.0-or-later`). Es wird ohne jede Gewährleistung bereitgestellt.

Wenn Sie GreenQR in einem eigenen Projekt verwenden, freuen wir uns über einen Hinweis auf den Urheber, etwa im Footer oder in der Dokumentation. Das ist eine Bitte, keine Lizenzbedingung.

## 🙏 Danksagungen

- [@lglab/react-qr-code](https://github.com/LGLabGreg/react-qr-code) für die QR-Code-Generierung
- [shadcn/ui](https://ui.shadcn.com/) für die UI-Komponenten
- [Lucide React](https://lucide.dev/) für die Icons
- [Font Awesome Free](https://fontawesome.com/) für die auswählbaren Logos (Icons: CC BY 4.0)
- [Tailwind CSS](https://tailwindcss.com/) für das Styling-Framework

## 📞 Support

Bei Fragen oder Problemen:
- Erstellen Sie ein Issue auf GitHub
- Kontaktieren Sie uns über das Impressum

---

**GreenQR** - Erstellen Sie schöne QR-Codes mit benutzerdefinierten Logos und Farben 