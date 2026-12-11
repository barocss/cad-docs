---
title: SDK Master Roadmap (v0.1.0 → v1.0.0 GA)
description: Public release roadmap for the 13 MIT @barocss/* CAD SDKs from v0.1.0 through v1.0.0 GA — with v0.2.0 stable SHIPPED and v0.3.0-beta.1 pre-release LIVE (Smooth Overflow, Direct Manipulation & Instant3D, Break Views, Pipe Manifold Shell, PMI, External FEA/CFD, 56 EN/AISC Frames).
---

# SDK Master Roadmap (`v0.1.0 → v1.0.0 GA`)

All **13 publishable MIT `@barocss/*` SDK packages** ship under lockstep SemVer (`0.MINOR.PATCH`) during the `0.x` series on the path to **`1.0.0 GA`** ([Versioning & Release Policy](https://github.com/barocss/cad-docs/blob/main/VERSIONING.md) · [Stable `v0.2.0`](https://github.com/barocss/cad/releases/tag/v0.2.0) · [Preview `v0.3.0-beta.1`](https://github.com/barocss/cad/releases/tag/v0.3.0-beta.1) · [Quickstart & Starters](/guide/starters)).

## 1. 13-SDK Portfolio (Tier 1 & Tier 2)

| Tier | Package | Role | Docs |
| --- | --- | --- | --- |
| **Tier 1 (Core)** | `@barocss/cad` | Pure-TS B-Rep & NURBS kernel, Booleans, Smooth Overflow fillets/chamfers, Pipe Manifold Shell, STEP/IGES/STL/DXF I/O, `/plugin` SPI, `/worker` RPC | [CAD Kernel](/packages/cad/) |
| **Tier 1 (Core)** | `@barocss/cad-projection` | Deterministic headless 2D HLR vector SVG, PNG, `/pdf`, `/dxf`, `/break-view` & AP242 GD&T rendering | [CAD Projection](/packages/cad-projection/) |
| **Tier 1 (Core)** | `@barocss/cad-interop` | Consolidated 10-subpath Three.js / Babylon.js / Pixi3D adapters, GLB codecs, KiCad PCB & STEP healing | [CAD Interop](/packages/cad-interop/) |
| **Tier 1 (Core)** | `@barocss/cad-model` | Parametric `.bcad` document model, Layer 2 Direct Manipulation & Instant3D, Selective 2D/3D Edge Extrude, assemblies & robotics | [CAD Model](/packages/cad-model/) |
| **Tier 2 (Domain)** | `@barocss/cad-frames` | Structural frames, weldments, 56 EN/AISC section tables, gussets & CSV/JSON cut lists | [Frames](/studio/frames) |
| **Tier 2 (Domain)** | `@barocss/cad-sheet` | Sheet-metal flanges/hems/jogs, per-bend inner radius recognition, K-factor flat DXF unfolding & nesting | [Sheet Metal](/how/sheet-metal) |
| **Tier 2 (Domain)** | `@barocss/cad-parts` | Anchored standard mechanical parts (gears, drives, shafts, bearings, springs, cams, ISO 286 fits) | [Mechanical Parts](/studio/modeling/mechanical-parts) |
| **Tier 2 (Domain)** | `@barocss/cad-cae` | External FEA/CFD solver bridge SPI, modal/buckling FEA, midsurface L/T/X joints, Pareto DoE, CAM, DFM & tolerance | [Simulate & Manufacturing](/studio/simulate) |
| **Tier 2 (Runtime)** | `@barocss/physics` | Bounded fixed-step engineering physics checks (41+ analytical oracles) | [Physics](/packages/physics/) |
| **Tier 2 (Rendering)** | `@barocss/gpu` | WebGPU PBR renderer, MatCap shading, shadows, matrix-free FEA PCG & DFM compute passes | [GPU](/packages/gpu/) |
| **Tier 2 (Rendering)** | `@barocss/viewer` | Framework-agnostic CAD viewport with automatic WebGL2/2D/SVG fallback, picking & snapshots | [Viewer](/packages/viewer/) |
| **Tier 2 (UI SDK)** | `@barocss/cad-react` | SSR-safe JSX CAD DSL (`/dsl`), `useCadExport`, `<DrawingSheet />`, `<CadViewport />` & `<CadDrawing />` (`/sdk`) | [CAD React](/packages/cad-react/) · [SDK](/packages/cad-react/sdk) |
| **Tier 2 (CLI / MCP)** | `@barocss/cad-cli` | Headless `barocss-cad` CLI & 29-tool structured stdio JSON-RPC 2.0 MCP server (`--step-log`, Direct Manipulation, CAE, modular skills) | [CLI & MCP](/agent/cli) |

## 2. Five Release Milestones (`v0.1.1 → v1.0.0 GA`)

### Milestone 1 — `v0.1.1` (Hardening) — **SHIPPED ✅**
*Landed in [`v0.2.0`](https://github.com/barocss/cad/releases/tag/v0.2.0) (PR [#3364](https://github.com/barocss/cad/pull/3364) & [#3367](https://github.com/barocss/cad/pull/3367)):*
- **Cross-platform `test:consumer` parity**: Replaced hardcoded macOS evidence paths with `os.tmpdir()` (`BAROCSS_EVIDENCE_DIR`) so `pnpm --filter @barocss/cad test:consumer` passes on Linux CI runners and macOS.
- **Zero-error lint gate**: Resolved all `@barocss/cad` ESLint issues (`pnpm --filter @barocss/cad lint` exits `0`) and aligned `CAD_REFUSAL_CODES` parity.
- **Public API surface `.d.ts` guard**: Automated `scripts/check-api-surface.mjs` snapshot check across all 13 MIT SDKs.

### Milestone 2 — `v0.2.0` (Manufacturing & Kernel Power-Up) — **SHIPPED ✅**
*Published at [`barocss/cad` `v0.2.0`](https://github.com/barocss/cad/releases/tag/v0.2.0) with all **13 MIT `.tgz` tarballs**:*

- **Track A — Vector PDF & Layered 2D DXF Drawings** ([#3360](https://github.com/barocss/cad/issues/3360) · PR [#3365](https://github.com/barocss/cad/pull/3365) — **SHIPPED ✅**):
  - **`@barocss/cad-projection/pdf`**: Pure-TypeScript, zero-native-dependency vector PDF 1.4 drawing sheet writer (`renderPdf`, `renderPdfBytes`) supporting ISO A4–A0 / ANSI A–D sizes, ISO 5455 scales, third/first-angle ISO 128-30 projection symbol, dashed hidden lines, auto centerlines, dimensions, section hatches, BOM table, and toggleable title block metadata.
  - **`@barocss/cad-projection/dxf`**: Deterministic ASCII DXF 2000+ (`AC1015`) & R12 (`AC1009`) 2D drawing exporter (`exportDrawingDxf`) with canonical layers (`VISIBLE`, `HIDDEN`, `CENTER`, `DIM`, `SECTION_HATCH`, `BORDER`), verified via `parseDxf` roundtrip.
- **Track B — IGES 5.3 Hardening, Far-from-Origin Invariance & Non-Blocking Worker RPC** ([#3361](https://github.com/barocss/cad/issues/3361) · PRs [#3366](https://github.com/barocss/cad/pull/3366), [#3367](https://github.com/barocss/cad/pull/3367) — **SHIPPED ✅**):
  - **General IGES 5.3 Boehm clamping**: Replaced outer-knot overwrites in `normalizeClampedKnots` with exact Boehm knot insertion, pruned interior multiplicity `> degree`, and preserved standalone surface DE labels across Entities `100`, `102`, `110`, `124`, `126`, `128`, `142`, and `144`.
  - **Far-from-origin invariance**: Centroid-shifted linear solves and surface fairing in `fitSetbackG1Patch` and `fairSurface` (`(0,0,0)` vs `(100000, -50000, 25000)` invariant within `1e-6`), plus directional UV seed grids in `brep-tessellate.ts`.
  - **Non-blocking `@barocss/cad/worker` RPC**: Zero-`node:*` `createCadWorkerClient` & `createCadWorkerHandler` over Web `Worker`, `MessagePort`, and Node `worker_threads` with `AbortSignal` cancellation, progress callbacks, timeouts, and structured `KernelError` serialization.
- **13-Package MIT Expansion** (PR [#3368](https://github.com/barocss/cad/pull/3368) — **SHIPPED ✅**):
  - Restored **`@barocss/cad-model`** (`.bcad` document model) and **`@barocss/cad-cli`** (`barocss-cad` CLI + structured stdio MCP server) as standalone built `dist/` MIT tarballs.

### Milestone 3 — `v0.3.0` (API Cleanup, Direct Manipulation & DX — Pre-npm Launch Gate) — **`v0.3.0-beta.1` LIVE ✅ / GA Polish 🚧**
*Pre-release snapshot published at [`barocss/cad` `v0.3.0-beta.1`](https://github.com/barocss/cad/releases/tag/v0.3.0-beta.1) (35+ PRs `#3370`–`#3405`, [#3362](https://github.com/barocss/cad/issues/3362)):*
- **Stable `@barocss/cad/plugin` SPI** (PR [#3370](https://github.com/barocss/cad/pull/3370) — **SHIPPED in `beta.1` ✅**): Formalized domain extension SPI and retired `./internal/part-kernel`.
- **`@barocss/cad-interop` subpath consolidation** (PR [#3372](https://github.com/barocss/cad/pull/3372) — **SHIPPED in `beta.1` ✅**): Consolidated `62 → 10` clean public subpaths, added `sanitizeExportFileStem`, and standardized `BUDGET` diagnostics.
- **Universal WebGL2 / 2D / SVG fallback & Next.js App Router SSR** (PR [#3376](https://github.com/barocss/cad/pull/3376) — **SHIPPED in `beta.1` ✅**): `@barocss/viewer` + `@barocss/gpu` automatic fallback, `@barocss/cad-react` App Router SSR safety, `useCadExport`, and `<DrawingSheet />`.
- **Tree-shaking bundle diet** (PR [#3392](https://github.com/barocss/cad/pull/3392) — **SHIPPED in `beta.1` ✅**): Automated `check:bundle-size` guard (`-99.8%` unused code reduction; `@barocss/cad-projection/pdf` `17.2 KB` gzip).
- **Wave 9 Plasticity-style Smooth Overflow & Kernel Hardening** (PRs [#3399](https://github.com/barocss/cad/pull/3399), [#3401](https://github.com/barocss/cad/pull/3401), [#3402](https://github.com/barocss/cad/pull/3402), [#3404](https://github.com/barocss/cad/pull/3404) — **SHIPPED in `beta.1` ✅**): `overflow: 'auto'` on Fillet & Chamfer, Pipe Manifold Shell (`Cyl+Cyl` tees/crosses/Y-junctions), `<2 ms` dense 192-arc Ellipse Shell, `5.3×` Boolean speedup, `33 → 0` Invalid B-Rep, `3 → 0` Hangs, and `-91%` SDK command false positives.
- **Layer 2 Direct Manipulation, Instant3D & Selective Edge Extrude** (PRs [#3395](https://github.com/barocss/cad/pull/3395), [#3398](https://github.com/barocss/cad/pull/3398), [#3400](https://github.com/barocss/cad/pull/3400) — **SHIPPED in `beta.1` ✅**): `directMoveEdge`, `directMoveFace`, `directResizeCylinder`, `resolveEntityProvenance`, `applyInstant3dEdit`, 5 new `@barocss/cad-cli` MCP tools, selective 2D sketch `edgeIndices` extrude, and direct 3D body-edge `surface-extrude`.
- **Curved-Edge Break Views & Smart A4 Auto-Scale** (PRs [#3396](https://github.com/barocss/cad/pull/3396), [#3403](https://github.com/barocss/cad/pull/3403) — **SHIPPED in `beta.1` ✅**): `@barocss/cad-projection/break-view` (`applyBreakView` / `applyBreakViewToDocument`) for SVG, Vector PDF, and Layered DXF, beside-title-block auto-scale, and `point-to-line` / `circle-to-circle` dimensions.
- **Remaining before `v0.3.0` final**: React `<DrawingSheet breakView={...} />` prop parity, CLI `overflow`/`breakView` flags, and downstream validation across `cad-studio`, `cad-cloud`, and `cad-docs`.

### Milestone 4 — `v0.5.0` (Assemblies, PMI & Tier-2 Maturity) — **Accelerated (Core Tracks Live in `v0.3.0-beta.1` 🚧)**
*Multi-body mechanical assemblies, semantic GD&T, and hardened domain solvers* ([#3363](https://github.com/barocss/cad/issues/3363)):
- **Named assembly anchors & mate connectors** (PR [#3385](https://github.com/barocss/cad/pull/3385) — **Preview in `beta.1` ✅**) + scoped O(1) 1,000+ instance assembly lookup & full `@barocss/cad/assembly` mate solver & interference checks (In Progress).
- **STEP AP242 semantic PMI / GD&T roundtrip + PDF GD&T rendering** (PR [#3388](https://github.com/barocss/cad/pull/3388) — **SHIPPED in `beta.1` ✅**).
- **`@barocss/physics` oracle coverage lift**: Expanded to **41 analytical physics oracles** (PR [#3381](https://github.com/barocss/cad/pull/3381) — **SHIPPED in `beta.1` ✅**).
- **Tier-2 hardening**: External FEA/CFD solver bridge SPI, modal/buckling FEA, midsurface L/T/X joints & Pareto DoE (`@barocss/cad-cae`, [#3388](https://github.com/barocss/cad/pull/3388), [#3390](https://github.com/barocss/cad/pull/3390)), **56 EN/AISC structural frame profiles + CSV/JSON cut lists** (`@barocss/cad-frames`, [#3394](https://github.com/barocss/cad/pull/3394)), and per-bend inner radius recognition (`@barocss/cad-sheet`, [#3396](https://github.com/barocss/cad/pull/3396)) — **SHIPPED in `beta.1` ✅**.

### Milestone 5 — `v1.0.0 GA` (Enterprise Stability & SLA) — **Planned**
*Production commitment for commercial OEMs, configurator platforms, and cloud CAD APIs:*
- **Enterprise SemVer freeze**: Long-term public API stability guarantees across all Tier 1 and Tier 2 packages.
- **4-runtime matrix CI**: Automated verification on every release across **Node.js**, **Chrome**, **Safari**, and **Cloudflare Workers**.
- **`100k+` nightly fuzz SLA**: Continuous randomized geometry & Boolean fuzzing with zero uncaught exceptions (typed [refusal codes](/reference/refusals) only).
- **Design partner validation**: Sign-off with 5 B2B manufacturing/CAD design partners in production.

## 3. Kernel Throughput & Oracle KPI Targets (`v0.1.0 → v1.0.0`)

Measured against [`BENCHMARKS.md`](https://github.com/barocss/cad-docs/blob/main/BENCHMARKS.md) baselines:

| KPI | `v0.1.0` Measured | `v0.3.0-beta.1` Status | `v1.0.0 GA` Target | Tracking Issue |
| --- | ---: | --- | ---: | --- |
| **100-face Analytic Boolean Union** (`boolean-100face-pair`) | `27.8 ms` | **`5.3×` batch/BVH speedup** (#3386) | **`≤ 20 ms`** | [#3361](https://github.com/barocss/cad/issues/3361) |
| **12-edge Box Fillet + 8 Setback Corners** (`box-fillet-12-edges`) | `272.5 ms` cold (`161.0 ms` warmed) | Smooth `overflow: 'auto'` + thin-wall clamp (#3399, #3403) | **`≤ 150 ms`** | [#3361](https://github.com/barocss/cad/issues/3361) |
| **2,000-hole Patterned Plate** (`patterned-plate-holes-2000`) | `489.1 ms` | `0` hangs, `0` Invalid B-Rep (#3402, #3404) | **`≤ 350 ms`** | [#3361](https://github.com/barocss/cad/issues/3361) |
| **Dense 192-Arc Ellipse Shell** | — | **`< 2 ms`** compact open-Bézier walls (#3404) | **`< 2 ms`** | [#3361](https://github.com/barocss/cad/issues/3361) |
| **Analytical Curved-Boolean Oracles** (`rb4-oracle` + sweep) | `94 / 94 PASS` | `0` Invalid B-Rep + Viviani near-tangent (#3380, #3402) | **`150 / 150 PASS`** | [#3361](https://github.com/barocss/cad/issues/3361) · [#3363](https://github.com/barocss/cad/issues/3363) |

## Next Steps

- Try `v0.2.0` (stable) or `v0.3.0-beta.1` (preview) today in [SDK Quickstart & Starters](/guide/starters).
- Connect Claude Code, Codex, or Cursor to the 29-tool MCP server in [Claude Code, Codex & Live Studio MCP](/guide/claude-codex-mcp).
- Inspect the live benchmarks in [`BENCHMARKS.md`](https://github.com/barocss/cad-docs/blob/main/BENCHMARKS.md) and [`CHANGELOG.md`](https://github.com/barocss/cad-docs/blob/main/CHANGELOG.md).
