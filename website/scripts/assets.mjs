// Copy approved TAKO brand assets and Canonical Mascot V4 sprites at build time (single source of truth).
import { copyFileSync, mkdirSync, readdirSync } from 'node:fs';

const out = new URL('../public/brand/', import.meta.url);
const mascotOut = new URL('../public/brand/mascot/', import.meta.url);
mkdirSync(mascotOut, { recursive: true });

for (const name of [
  'tako-icon.svg',
  'tako-logo.svg',
  'tako-header-dark.svg',
  'tako-header-light.svg',
  'social-preview.png',
]) {
  copyFileSync(new URL(`../../docs/assets/${name}`, import.meta.url), new URL(name, out));
}

const mascotSrc = new URL('../../docs/assets/mascot/', import.meta.url);
for (const file of readdirSync(mascotSrc)) {
  if (file.endsWith('.png')) {
    copyFileSync(new URL(file, mascotSrc), new URL(file, mascotOut));
  }
}
