// Static and semantic rendered-HTML checks for the built TAKO site. No dependency beyond Node.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const files = readdirSync(dist, { recursive: true }).map(String);
const read = (name) => readFileSync(join(dist, name), 'utf8');
const pages = files.filter((name) => name.endsWith('.html'));
const base = '/tako';

test('all 8 expected public pages exist', () => {
  for (const page of [
    'index',
    'getting-started/index',
    'capabilities/index',
    'sources-and-assistants/index',
    'architecture/index',
    'vision/index',
    'roadmap/index',
    'brand/index',
  ]) {
    assert.ok(pages.includes(`${page}.html`), page);
  }
});

test('nothing is loaded from another origin', () => {
  const external = [];
  for (const name of pages) {
    for (const [tag] of read(name).matchAll(
      /<(?:script|img|source|iframe|video|audio|embed|object|link)\b[^>]*>/gi,
    )) {
      if (/^<link rel="canonical" href="https:\/\/mmontielpz\.github\.io\/tako\/[^"]*"\/?>$/.test(tag)) continue;
      if (/\b(?:src|href|data|srcset)\s*=\s*["']?\s*(?:https?:)?\/\//i.test(tag)) {
        external.push(`${name}: ${tag}`);
      }
    }
  }
  for (const name of files.filter((file) => file.endsWith('.css') || file.endsWith('.html'))) {
    if (/url\(\s*["']?(?:https?:)?\/\/|@import\s+["'](?:https?:)?\/\//i.test(read(name))) {
      external.push(name);
    }
  }
  assert.deepEqual(external, []);
});

test('internal links and assets resolve under /tako', () => {
  const missing = [];
  for (const name of pages) {
    for (const [, target] of read(name).matchAll(/\b(?:href|src)="(\/[^"#?]*)/g)) {
      if (target !== base && !target.startsWith(`${base}/`)) {
        missing.push(`${name}: ${target} leaves the base path`);
        continue;
      }
      const local = target.slice(base.length) || '/';
      const path = join(dist, local.endsWith('/') ? `${local}index.html` : local);
      if (!existsSync(path)) missing.push(`${name}: ${target}`);
    }
  }
  assert.deepEqual(missing, []);
});

test('unpublished build asks not to be indexed', { skip: process.env.TAKO_PUBLISH === 'true' }, () => {
  for (const name of pages) assert.match(read(name), /name="robots" content="noindex, nofollow"/, name);
});

test('rendered HTML enforces canonical TAKO identity, v0.1.0a3 version parity, and zero stale wheel refs', () => {
  const pyproject = readFileSync(join(root, '../pyproject.toml'), 'utf8');
  const expectedVersion = pyproject.match(/^version = "([^"]+)"/m)?.[1];
  assert.ok(expectedVersion, 'pyproject.toml version missing');
  const home = read('index.html');
  const brand = read('brand/index.html');
  assert.match(home, /TAKO/);
  assert.match(home, new RegExp(expectedVersion.replace(/\./g, '\\.')));
  assert.match(home, /https:\/\/github\.com\/mmontielpz\/tako/);
  assert.match(home, /\/tako\/brand\/mascot\/tako_researching_01\.png/, 'home must render Canonical Mascot V4');
  assert.match(brand, /Canonical Mascot V4/, 'brand page must document Canonical Mascot V4');
  assert.doesNotMatch(brand, /16×16/, 'brand page must not advertise superseded 16x16 mascot');
  assert.ok(existsSync(join(dist, 'brand/mascot/tako_researching_01.png')), 'tako_researching_01.png missing from dist');
  for (const name of pages) {
    const html = read(name);
    assert.doesNotMatch(html, /tako_researcher_preview-0\.1\.0a2/, `${name}: stale 0.1.0a2 wheel`);
    assert.doesNotMatch(html, /\{(?:wheelFile|version|docsUrl|repoUrl|releaseUrl)\(\)\}/, `${name}: uninterpolated MDX expression`);
    assert.doesNotMatch(html, /AI-SDLC Lite/i, `${name}: unintended AI-SDLC Lite reference`);
  }
});
