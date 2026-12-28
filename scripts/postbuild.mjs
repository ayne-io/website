import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const distDir = join(process.cwd(), 'dist');
const indexPath = join(distDir, 'index.html');
const html = readFileSync(indexPath, 'utf8');

// 1. SPA fallback for unknown paths
copyFileSync(indexPath, join(distDir, '404.html'));

// 2. Pre-rendered route entry for /fleet so GitHub Pages serves HTTP 200 with Fleet SEO metadata
const fleetTitle = 'Ayne Fleet — Every car in your fleet, mirrored live';
const fleetDesc =
  'A connected device gives each car a digital twin: location, mileage, battery, fault codes and service status in one place. Built for car-rental fleets.';
const fleetUrl = 'https://ayne.io/fleet';

const fleetHtml = html
  .replace(/<title>.*?<\/title>/, `<title>${fleetTitle}</title>`)
  .replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${fleetDesc}" />`,
  )
  .replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${fleetUrl}" />`,
  )
  .replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${fleetUrl}" />`,
  )
  .replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${fleetTitle}" />`,
  )
  .replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${fleetDesc}" />`,
  )
  .replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${fleetTitle}" />`,
  )
  .replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${fleetDesc}" />`,
  );

const fleetDir = join(distDir, 'fleet');
mkdirSync(fleetDir, { recursive: true });
writeFileSync(join(fleetDir, 'index.html'), fleetHtml);
console.log('Generated dist/404.html and dist/fleet/index.html');
