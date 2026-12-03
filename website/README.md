# Website

The official **TAKO** public website: Astro with Starlight, static output, published at <https://mmontielpz.github.io/tako/>.

## Run locally

Node 24.16.0+.

```bash
cd website
npm ci --ignore-scripts --no-audit --no-fund
npm run dev      # development server
npm run check    # copy assets, build, and run static semantic checks
```

## Architecture & Guarantees

- **Single source of truth (`src/lib/canonical.mjs`):** Reads version, package name, and CLI entry point from `pyproject.toml`.
- **Tokyo Scientific Wizard V3 Dark & Light themes:** Zero external fonts, zero analytics, inline stylesheets (`inlineStylesheets: 'always'`), reduced-motion support.
- **Manual publication:** `.github/workflows/pages.yml` deploys from `main` only via `workflow_dispatch`.
