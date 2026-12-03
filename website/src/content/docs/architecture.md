---
title: Architecture
description: Zero-dependency Python CLI architecture and Rust/Tauri/Preact desktop foundation in TAKO.
---

TAKO currently comprises two clearly separated layers inside `mmontielpz/tako`:

## 1. Published Zero-Dependency Python CLI (`tools/`)

- **Runtime:** Python `>= 3.9` standard library only (`tako-researcher-preview` wheel, `dependencies = []`).
- **Discovery & Verification:** Bounded open-access adapters (`tools/sota_discovery/`), offline fixture workflow (`tools/sota_ai_native/`), bibliographic integrity checks (`tools/sota_integrity.py`), and evidence normalization (`tools/sota_evidence.py`).
- **Portable Exports:** Deterministic `tako_workspace.json`, Markdown, CSV, JSON, BibTeX (`references.bib` vs. `references_candidates.bib`), and RIS outputs.
- **Source-Only Evidence Auth (`tools/evidence_auth/`):** Optional offline Ed25519 signing/verification probes (`25` tests) intentionally excluded from the zero-dependency wheel.

## 2. Experimental Desktop Foundation (`src/`, `bridge/`, `ui/`, `src-tauri/`)

- **Headless Rust Engine (`src/`, `bridge/`):** Typed JSON command bridge, mission lifecycle, and local persistence tested in CI (`cargo test --workspace --locked`).
- **Preact + TypeScript UI (`ui/`):** Includes the 16×16 pixel-art Tako companion (`ui/src/pixelGrid.ts`) tested against the real engine harness in CI.
- **Tauri 2 Shell (`src-tauri/`):** Native desktop shell with active vertical-slice development on `develop` (PR #33); **not** yet a packaged desktop release.

Full architecture docs: [ARDE Architecture](https://github.com/mmontielpz/tako/blob/main/docs/architecture/ARDE_ARCHITECTURE.md) and [ARDE Diagrams](https://github.com/mmontielpz/tako/blob/main/docs/architecture/ARDE_ARCHITECTURE_DIAGRAMS.md).
