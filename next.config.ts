import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Reine Client-App: `next build` erzeugt statische Dateien in `out/`,
  // die auf jedem Webspace ohne Node.js-Server laufen.
  output: 'export',
};

export default nextConfig;
