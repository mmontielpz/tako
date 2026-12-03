// Reads canonical package metadata from pyproject.toml at build time so website content cannot drift.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const repoRoot = resolve(process.cwd(), '..');
const fail = (what) => {
  throw new Error(`canonical content not found: ${what}`);
};

export const read = (path) => readFileSync(resolve(repoRoot, path), 'utf8');

export const version = () =>
  read('pyproject.toml').match(/^version = "([^"]+)"/m)?.[1] ?? fail('pyproject version');

export const packageName = () =>
  read('pyproject.toml').match(/^name = "([^"]+)"/m)?.[1] ?? fail('pyproject name');

export const wheelFile = () => `${packageName().replace(/-/g, '_')}-${version()}-py3-none-any.whl`;
