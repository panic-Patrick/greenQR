# GreenQR

**English** | [Deutsch](README.de.md)

[![CI](https://github.com/panic-Patrick/greenQR/actions/workflows/ci.yml/badge.svg)](https://github.com/panic-Patrick/greenQR/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/panic-Patrick/greenQR)](https://github.com/panic-Patrick/greenQR/releases)
[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-34d399)](LICENSE)

Design QR codes for links, WiFi, contacts and email, and download them as PNG, JPG or SVG. GreenQR runs entirely in your browser: no account, no tracking, and nothing you enter leaves your device.

![GreenQR with the forms on the left and the QR code preview on the right](docs/screenshot.png)

## Features

**Content**

- URL or text
- WiFi access (WPA/WPA2/WPA3, WEP or open, including hidden networks)
- Contact as vCard 3.0, with multiple phone numbers (mobile, work, home) and email addresses
- Email with recipient, subject and message

**Design**

- 11 module shapes, 14 corner frames and 15 corner dots
- Solid color, or a linear or radial gradient
- Any background color, or transparent (PNG and SVG)
- Frames with your own text: banner, ticket, speech bubble or line
- Logo in the center: choose from 40 icons or upload your own file (PNG, JPG, SVG)
- Warning when the code and background colors are too similar

The interface is available in German and English.

> [!TIP]
> Not every scanner can read unusual shapes, large logos or light codes on a dark background. Test your code with a phone before you print it.

## Host it yourself

1. Download `greenqr-vX.Y.Z.zip` from the [latest release](https://github.com/panic-Patrick/greenQR/releases/latest).
2. Upload its contents to the root directory of a domain or subdomain.

These are static files, so you don't need a Node.js server.

> [!IMPORTANT]
> The legal notice and privacy policy in the release apply to the original site. To run your own site, you need to change both and build it yourself. The [guide](ANLEITUNG.md) (in German) explains how.

## Development

You need Node.js 24 or later.

```bash
git clone https://github.com/panic-Patrick/greenQR.git
cd greenQR
npm install
npm run dev
```

The app then runs at http://localhost:3000.

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the static site into `out/` (downloads the fonts, so it needs internet access) |
| `npm run preview` | View the built site locally |
| `npm run lint` | Check the code with ESLint |
| `npm run typecheck` | Check the types |
| `npm test` | Run the tests |

### Structure

```
src/
├── app/            # Layout, page and theme (globals.css)
├── components/     # Interface, entry point is QRGenerator.tsx
│   ├── forms/      # One form per content type
│   └── ui/         # shadcn/ui components
├── i18n/           # Translations and meta texts
├── types/          # Shared types
└── utils/          # QR contents, logos, colors, validation
```

Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, shadcn/ui and [@lglab/react-qr-code](https://github.com/LGLabGreg/react-qr-code).

### Publish a release

Raise the version in your branch and commit the change together with your work:

```bash
npm version minor --no-git-tag-version   # or patch or major
```

When the pull request is merged into `main`, the [release workflow](.github/workflows/release.yml) checks whether this version already has a tag. If not, it checks and builds the site, then creates the tag and a GitHub release with a ZIP file and a list of changes. Merges without a new version don't create a release. Versions such as `1.2.0-beta.1` are marked as pre-releases.

## Contributing

Please report bugs and ideas as an [issue](https://github.com/panic-Patrick/greenQR/issues). For bugs, include your browser, your operating system and the steps to reproduce the problem. Pull requests are welcome. Linting, type checks, tests, the build and new dependencies are checked automatically.

## License

Copyright © 2025–2026 Patrick Kämpf

GreenQR is free software. You may redistribute and modify it under the terms of the [GNU General Public License](LICENSE), either version 3 or (at your option) any later version (`GPL-3.0-or-later`). It comes without any warranty.

We appreciate a credit to the author, for example in the footer or the documentation. This is a request, not a condition of the license.

The selectable logos come from [Font Awesome Free](https://fontawesome.com/) (icons: CC BY 4.0), the interface icons from [Lucide](https://lucide.dev/). Brand logos belong to their respective owners.
