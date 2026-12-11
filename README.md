# BaroCSS CAD Documentation & Starter Kits (`barocss/cad-docs`)

Standalone MIT documentation site, AI-ready `/llms*.txt` corpus, and 3 killer reference starter kits consuming published npm `@barocss/*@^0.1.0` packages.

## Quickstart

```sh
pnpm install
pnpm check:docs
pnpm dev
```

## Contents

- `docs/` — VitePress documentation, guides, and interactive algorithm visualizers
- `starters/` — 3 copy-pasteable starter kits (React 3D Product Configurator, DXF CNC Quoter, AI Code-to-STEP Agent Loop)
- `BENCHMARKS.md`, `VERSIONING.md`, `CHANGELOG.md` — Synchronized SDK release snapshots

## Release Sync

Automatically triggered via `repository_dispatch` (`event_type: sdk-released`) whenever [`barocss/cad`](https://github.com/barocss/cad) publishes a new SemVer release tag.
