// Copy approved TAKO brand assets at build time so the repository keeps a single source of truth.
import { copyFileSync, mkdirSync } from 'node:fs';

const out = new URL('../public/brand/', import.meta.url);
mkdirSync(out, { recursive: true });
for (const name of [
  'tako-icon.svg',
  'tako-logo.svg',
  'tako-header-dark.svg',
  'tako-header-light.svg',
  'social-preview.png',
]) {
  copyFileSync(new URL(`../../docs/assets/${name}`, import.meta.url), new URL(name, out));
}
