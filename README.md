<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/tako-header-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/tako-header-light.svg" />
    <img alt="TAKO — Scientific Research Workspace (Agentic Research Development Environment)" src="docs/assets/tako-header-dark.svg" width="840" />
  </picture>
</p>

# TAKO

**Your Research Mate.** — *A local-first Scientific Research Workspace (Agentic Research Development Environment — ARDE).*

[![CI](https://github.com/mmontielpz/tako/actions/workflows/hygiene.yml/badge.svg?branch=main)](https://github.com/mmontielpz/tako/actions/workflows/hygiene.yml)
[![Release](https://img.shields.io/badge/pre--release-v0.1.0a3-A666F5.svg)](https://github.com/mmontielpz/tako/releases/tag/v0.1.0a3)
[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)

> *From research questions to reproducible scientific knowledge.*

TAKO is an open-source, local-first **Scientific Research Workspace** built for researchers, scientists, professors, and graduate students who want bounded scientific discovery, bibliographic verification, and portable research artifacts without sacrificing scientific integrity or local ownership.

> [!NOTE]
> **Status:** Experimental CLI Preview — latest public pre-release **`v0.1.0a3`** (`tako-researcher-preview`, zero external Python runtime dependencies; GitHub Releases wheel only, no PyPI package). Qualified natively on **CachyOS Linux** (Python `3.14`); CI-tested on **Ubuntu 24.04 LTS** (Python `3.9`–`3.14`) and **Windows** (Python `3.12`); native macOS is `NOT_TESTED`. The Rust/Tauri/TypeScript desktop foundation (`src/`, `bridge/`, `ui/`, `src-tauri/`) is present in this repository with active vertical-slice work on `develop` (PR #33), **not** yet a packaged desktop release.

[Website](https://mmontielpz.github.io/tako/) · [Quickstart](https://mmontielpz.github.io/tako/getting-started/) · [Capabilities & Integrity](https://mmontielpz.github.io/tako/capabilities/) · [Sources & Assistants](https://mmontielpz.github.io/tako/sources-and-assistants/) · [Architecture](https://mmontielpz.github.io/tako/architecture/) · [Roadmap](docs/product/ROADMAP.md) · [Brand Assets](https://mmontielpz.github.io/tako/brand/)

---

## Why TAKO

AI-assisted literature workflows frequently fabricate citations, blur model recall with verified evidence, and trigger unbounded network or paid API calls. TAKO enforces:

- **Bounded scientific discovery:** Explicit `--max-http-requests`, `--max-requests`, `--max-rounds`, and `--max-papers` caps with source-specific pacing and `Retry-After` handling.
- **Verified vs. candidate bibliography separation:** Verified bibliographic records (`references.bib`) are strictly separated from unverified or ambiguous candidates (`references_candidates.bib`).
- **Honest abstention:** When full-text evidence or claim support is missing, TAKO emits `EXPLORATORY_LITERATURE_MAP` or `INSUFFICIENT_EVIDENCE` rather than manufacturing confidence.
- **Portable, zero-dependency workspaces:** Deterministic `tako_workspace.json`, Markdown, CSV, JSON, BibTeX, and RIS exports powered by the Python `3.9+` standard library.

## How TAKO Works

```text
1. Configure & Init → Select access profile (free default) and initialize a portable workspace
2. Discover         → Run offline fixture workflow OR bounded open-access discovery (OpenAlex, arXiv, Crossref)
3. Verify Evidence  → Normalize metadata, separate verified vs. candidate citations, abstain when unsupported
4. Export           → Produce deterministic Markdown, CSV, JSON, BibTeX, and RIS research artifacts
```

## Verified Scientific & Engineering Evidence

| Capability | Classification | Observed Evidence & Limits |
| --- | --- | --- |
| Zero-dependency Python CLI (`tako`) & portable workspace exports | **`DEMONSTRATED`** | Published `v0.1.0a3` wheel (`--no-deps`), tested in CI on Python `3.9`–`3.14` (Ubuntu) & `3.12` (Windows) |
| Bounded open-access discovery (`OpenAlex`, `arXiv`, `Crossref`) | **`LIVE_QUALIFIED`** | Qualified in `M024E` with explicit request budgets and polite pacing |
| Verified vs. candidate bibliography separation & abstention | **`OFFLINE_VALIDATED`** | Verified by deterministic regression suites (`tests/sota_discovery`, `tests/sota_ai_native`) |
| Offline cryptographic evidence signing (`tools/evidence_auth`) | **`OFFLINE_VALIDATED`** | Source-only (`25` probes in `tests/evidence_auth`); excluded from zero-dependency CLI wheel |
| Rust/Tauri/Preact desktop engine & UI (`src/`, `bridge/`, `ui/`) | **`EXPERIMENTAL`** | Tested in CI (`cargo test`, `ui` vitest); active vertical slice on `develop` (PR #33); no packaged desktop release |
| Offline fixture workflow (`tako sota-ai --provider fixture`) | **`SIMULATED`** | Deterministic zero-network fixture replay for testing and demonstrations |
| Native macOS & native Ubuntu desktop qualification | **`NOT_TESTED`** | Native Linux qualification performed on CachyOS; Ubuntu & Windows covered by CI |
| 14+ institutional/publisher adapters (`Scopus`, `PubMed`, `IEEE`, etc.) | **`DOCUMENTED_ONLY`** | Listed in `tako providers list`; disabled until adapters are implemented |
| Cumulative research memory, scientific RAG, knowledge graphs, career continuity | **`PLANNED`** | Long-term ARDE roadmap vision only |

## Reproducible Installation

TAKO is distributed via **GitHub Releases** (`v0.1.0a3`, zero external runtime dependencies; no PyPI package).

### Download-Inspect-Execute Bootstrap (Linux)

```bash
curl -fsSL https://raw.githubusercontent.com/mmontielpz/tako/main/install.sh -o install-tako.sh
less install-tako.sh
bash install-tako.sh
```

See [Linux Distribution Guide](docs/LINUX_DISTRIBUTION.md) for version pinning (`--version v0.1.0a3`), integrity checks (`SHA256SUMS`), `tako update`, and `tako uninstall`.

### Offline / Isolated Wheel Install (`--no-deps`, Python `>= 3.9`)

Download `tako_researcher_preview-0.1.0a3-py3-none-any.whl` and `SHA256SUMS` from [Release `v0.1.0a3`](https://github.com/mmontielpz/tako/releases/tag/v0.1.0a3):

```bash
# Linux
python3 -m venv .tako-venv
.tako-venv/bin/pip install --no-deps tako_researcher_preview-0.1.0a3-py3-none-any.whl
.tako-venv/bin/tako --version
```

```powershell
# Windows (PowerShell)
python -m venv .tako-venv
.\.tako-venv\Scripts\python.exe -m pip install --no-deps tako_researcher_preview-0.1.0a3-py3-none-any.whl
.\.tako-venv\Scripts\tako.exe --version
```

## Minimal Executable Research Workflow

```bash
# 1. Configure free open-access profile and check readiness
tako setup --profile free --non-interactive
tako providers list
tako doctor

# 2. Initialize a portable research workspace
tako init --workspace ./my_research \
  --topic "Graph Neural Networks for Molecular Property Prediction" \
  --objective "Identify foundational message-passing methods and reported limitations"

# 3a. Offline fixture workflow (zero network calls)
tako sota-ai --topic "Graph Neural Networks for Molecular Property Prediction" \
  --objective "Identify foundational message-passing methods and reported limitations" \
  --provider fixture --out-dir ./my_research/ai_out
tako evidence --workspace ./my_research --from-workflow-dir ./my_research/ai_out --out-dir ./my_research/evidence_ai

# 3b. Or bounded live open-access discovery (OpenAlex + arXiv + Crossref)
tako sota --topic "Graph Neural Networks for Molecular Property Prediction" \
  --objective "Identify foundational message-passing methods and reported limitations" \
  --iterative --sources openalex,arxiv,crossref --max-papers 10 --max-rounds 2 \
  --max-requests 4 --max-http-requests 16 --out-dir ./my_research/sota_out
tako evidence --workspace ./my_research --from-workflow-dir ./my_research/sota_out --out-dir ./my_research/evidence_sota

# 4. Inspect workspace status and export deterministic artifacts
tako status --workspace ./my_research
tako export --workspace ./my_research --out-dir ./my_research/export_out --format all
```

## Scientific Limitations & Non-Goals

- **No autonomous scientific discovery:** TAKO never claims complete literature coverage, guaranteed citation accuracy, or scientific superiority.
- **No PDF parsing:** Zero-dependency mode ingests `.txt`, `.md`, `.xml` (JATS), `.json`, `.bib`, and `.ris`; PDF ingestion is unsupported.
- **No semantic extraction:** Evidence processing normalizes supplied metadata and text fields; unsupported claims remain `NOT_VERIFIED` or `INSUFFICIENT_EVIDENCE`.
- **No secrets in workspaces or config:** Preferences live in `~/.config/tako/config.json` (Linux) or `%APPDATA%\tako\config.json` (Windows); credentials are never stored in config or workspaces.

## Scientific Sources vs. AI Assistants

TAKO maintains a strict boundary between **scientific bibliographic data sources** and **AI coding-agent assistants**:

### A. Scientific Information Sources

| Source | Status | Notes |
| --- | --- | --- |
| **OpenAlex** | **`LIVE_QUALIFIED`** | Default free open-access bibliographic API (`tako sota`) |
| **arXiv** | **`LIVE_QUALIFIED`** | Atom 1.0 API with 1 req/3s pacing (`--sources arxiv`) |
| **Crossref** | **`LIVE_QUALIFIED`** | Polite-pool REST API (`--sources crossref`) |
| **Semantic Scholar** | **`EXPERIMENTAL`** (`RATE_LIMITED`) | Optional; anonymous shared pool hit HTTP `429` in `M024E` |
| **Google Scholar** | **`DEMONSTRATED`** (`MANUAL_ASSISTED`) | Generates search URLs & imports user exports; zero scraping |
| **Scopus, IEEE, PubMed, WoS, Zotero, etc. (14+)** | **`DOCUMENTED_ONLY`** | Listed in `tako providers list`; disabled until adapters exist |

### B. AI Assistants & Native CLI Tools

| Assistant | Status | Notes |
| --- | --- | --- |
| **GitHub Copilot CLI** | **`EXPERIMENTAL`** (`PARTIAL` isolation) | Excluded from default security-qualified scope; requires explicit `--allow-paid-api`; token/USD usage `UNKNOWN`; CLI HTTP `NOT_OBSERVABLE` |
| **Antigravity (AGY)** | **`DEMONSTRATED`** (`EXTERNAL_CLI_ASSISTANT`) | Operates `tako` CLI externally; not a native `sota-ai` provider |

See [Agent Starter Prompts](docs/AGENT_STARTER_PROMPTS.md) for copy-paste workflows.

## Documentation Map

- **Product & Research:** [Product Vision](docs/product/PRODUCT_VISION.md) · [Capability Map](docs/product/PRODUCT_CAPABILITY_MAP.md) · [Research Workflows](docs/product/RESEARCH_WORKFLOWS.md) · [Researcher Quickstart](docs/RESEARCHER_QUICKSTART.md) · [Design System](docs/product/DESIGN_SYSTEM.md) · [Branding & Provenance](docs/assets/BRANDING_AND_PROVENANCE.md)
- **Architecture & Security:** [ARDE Architecture](docs/architecture/ARDE_ARCHITECTURE.md) · [ARDE Diagrams](docs/architecture/ARDE_ARCHITECTURE_DIAGRAMS.md) · [Security Limitations](docs/architecture/SECURITY_LIMITATIONS.md) · [Isolation Decision](docs/architecture/ISOLATION_DECISION.md) · [Linux Distribution](docs/LINUX_DISTRIBUTION.md)
- **Roadmap & State:** [Roadmap](docs/product/ROADMAP.md) · [Current State](CURRENT_STATE.md) · [Changelog](CHANGELOG.md) · [Website Sources](website/README.md)

## Contributing, Security, Citation & License

- **Contributing:** [CONTRIBUTING.md](CONTRIBUTING.md) · [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) · [AGENTS.md](AGENTS.md)
- **Security:** [SECURITY.md](SECURITY.md) · [Security Limitations](docs/architecture/SECURITY_LIMITATIONS.md)
- **Citation:** Cite exact release or commit via [CITATION.cff](CITATION.cff)
- **License:** [Apache License 2.0](LICENSE) ([NOTICE](NOTICE), [0001-license.md](docs/decisions/0001-license.md))
