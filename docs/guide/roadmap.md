---
title: SDK Master Roadmap (v0.1.0 → v1.0.0 GA)
description: "Public release roadmap for the 13 MIT @barocss/* CAD SDKs from v0.1.0 through v1.0.0 GA — with v0.3.0-beta.2 LIVE (all 6 SDK Master Queue pillars: Fluent Selector DSL, Assembly Constraint Solver, 1-Call 6-Process DFM & Quote, Production 2D Drawings, Three.js/R3F Bridge, and 10k-Seed Edge/Worker Assurance)."
---

# SDK Master Roadmap (`v0.1.0 → v1.0.0 GA`)

All **13 publishable MIT `@barocss/*` SDK packages** ship under lockstep SemVer (`0.MINOR.PATCH`) during the `0.x` series on the path to **`1.0.0 GA`** ([Versioning & Release Policy](https://github.com/barocss/cad-docs/blob/main/VERSIONING.md) · [Stable `v0.2.0`](https://github.com/barocss/cad/releases/tag/v0.2.0) · [Latest Preview `v0.3.0-beta.2`](https://github.com/barocss/cad/releases/tag/v0.3.0-beta.2) · [Quickstart & Starters](/guide/starters)).

## 1. 13-SDK Portfolio (Tier 1 & Tier 2)

| Tier | Package | Role | Docs |
| --- | --- | --- | --- |
| **Tier 1 (Core)** | `@barocss/cad` | Pure-TS B-Rep & NURBS kernel, Fluent Selector DSL (`/api`), Assembly Solver (`/assembly`), Smooth Overflow fillets/chamfers, Pipe Manifold Shell, STEP AP242 PMI, `/plugin` SPI, `/worker` RPC | [CAD Kernel](/packages/cad/) |
| **Tier 1 (Core)** | `@barocss/cad-projection` | Production 2D HLR drawings: SVG (`renderDrawingSheetSvg`), PNG, `/pdf`, `/dxf`, `/break-view`, Detail Views, BOM & Balloons, ISO 128 Section Hatch & GD&T | [CAD Projection](/packages/cad-projection/) |
| **Tier 1 (Core)** | `@barocss/cad-interop` | Zero-boilerplate Three.js & R3F CAD Bridge (`/three`), Babylon.js / Pixi3D adapters, GLB codecs, KiCad PCB & STEP healing (10 clean subpaths) | [CAD Interop](/packages/cad-interop/) |
| **Tier 1 (Core)** | `@barocss/cad-model` | Parametric `.bcad` document model, Layer 2 Direct Manipulation & Instant3D, Selective 2D/3D Edge Extrude, assemblies & robotics | [CAD Model](/packages/cad-model/) |
| **Tier 2 (Domain)** | `@barocss/cad-frames` | Structural frames, weldments, 56 EN/AISC section tables, gussets & CSV/JSON cut lists | [Frames](/studio/frames) |
| **Tier 2 (Domain)** | `@barocss/cad-sheet` | Sheet-metal flanges/hems/jogs, per-bend inner radius recognition, K-factor flat DXF unfolding & nesting | [Sheet Metal](/how/sheet-metal) |
| **Tier 2 (Domain)** | `@barocss/cad-parts` | Anchored standard mechanical parts (gears, drives, shafts, bearings, springs, cams, ISO 286 fits) | [Mechanical Parts](/studio/modeling/mechanical-parts) |
| **Tier 2 (Domain)** | `@barocss/cad-cae` | 1-call 6-process `analyzeDfm` & Quote (`/dfm`), External FEA/CFD solver bridge SPI, modal/buckling FEA, midsurface L/T/X joints, Pareto DoE, CAM & tolerance | [Simulate & Manufacturing](/studio/simulate) |
| **Tier 2 (Runtime)** | `@barocss/physics` | Bounded fixed-step engineering physics checks (41+ analytical oracles) | [Physics](/packages/physics/) |
| **Tier 2 (Rendering)** | `@barocss/gpu` | WebGPU PBR renderer, MatCap shading, shadows, matrix-free FEA PCG & DFM compute passes | [GPU](/packages/gpu/) |
| **Tier 2 (Rendering)** | `@barocss/viewer` | Framework-agnostic CAD viewport with automatic WebGL2/2D/SVG fallback, picking & snapshots | [Viewer](/packages/viewer/) |
| **Tier 2 (UI SDK)** | `@barocss/cad-react` | SSR-safe JSX CAD DSL (`/dsl`), `useCadExport`, `<DrawingSheet breakView={...} />`, `<CadViewport />` & `<CadDrawing />` (`/sdk`) | [CAD React](/packages/cad-react/) · [SDK](/packages/cad-react/sdk) |
| **Tier 2 (CLI / MCP)** | `@barocss/cad-cli` | Headless `barocss-cad` CLI & **30-tool** structured stdio JSON-RPC 2.0 MCP server (`export_drawing`, `--step-log`, Direct Manipulation, CAE, skills) | [CLI & MCP](/agent/cli) |

## 2. Five Release Milestones (`v0.1.1 → v1.0.0 GA`)

### Milestone 1 — `v0.1.1` (Hardening) — **SHIPPED ✅**
*Landed in [`v0.2.0`](https://github.com/barocss/cad/releases/tag/v0.2.0) (PR [#3364](https://github.com/barocss/cad/pull/3364) & [#3367](https://github.com/barocss/cad/pull/3367)):*
- Cross-platform Linux/macOS `test:consumer` parity, zero-error `@barocss/cad` ESLint gate, `CAD_REFUSAL_CODES` parity, and automated `scripts/check-api-surface.mjs` snapshot guard across all 13 MIT SDKs.

### Milestone 2 — `v0.2.0` (Manufacturing & Kernel Power-Up) — **SHIPPED ✅**
*Published at [`barocss/cad` `v0.2.0`](https://github.com/barocss/cad/releases/tag/v0.2.0) with all **13 MIT `.tgz` tarballs**:*
- **Track A ([#3360](https://github.com/barocss/cad/issues/3360) · PR [#3365](https://github.com/barocss/cad/pull/3365))**: Pure-TS `@barocss/cad-projection/pdf` vector PDF 1.4 sheets & `@barocss/cad-projection/dxf` layered 2D DXF (`AC1015`/`AC1009`).
- **Track B ([#3361](https://github.com/barocss/cad/issues/3361) · PRs [#3366](https://github.com/barocss/cad/pull/3366), [#3367](https://github.com/barocss/cad/pull/3367))**: General IGES 5.3 Boehm clamping, far-from-origin invariance, directional UV seed grids, and non-blocking `@barocss/cad/worker` RPC with `AbortSignal`.
- **13-Package MIT Expansion (PR [#3368](https://github.com/barocss/cad/pull/3368))**: Restored `@barocss/cad-model` and `@barocss/cad-cli` as standalone built `dist/` MIT tarballs.

### Milestone 3 — `v0.3.0` (6-Pillar SDK Master Queue & DX — Pre-npm Launch Gate) — **`v0.3.0-beta.2` LIVE ✅ / Final GA Cut 🚧**
*Pre-release snapshot published at [`barocss/cad` `v0.3.0-beta.2`](https://github.com/barocss/cad/releases/tag/v0.3.0-beta.2) (50+ merged PRs `#3370`–`#3421`, [#3362](https://github.com/barocss/cad/issues/3362)):*
- **Pillar 1 — Fluent Topology Selector DSL** (PR [#3414](https://github.com/barocss/cad/pull/3414) — **SHIPPED in `beta.2` ✅**): `.faces().top()`, `.bores()`, `.edges().convex()/.concave()`, `.sharedBy()`, and `.tangentChain()` in `@barocss/cad/api`.
- **Pillar 2 — Parametric Assembly Constraint Solver** (PR [#3415](https://github.com/barocss/cad/pull/3415), [#3421](https://github.com/barocss/cad/pull/3421) — **SHIPPED in `beta.2` ✅**): `@barocss/cad/assembly` (`createAssembly`, 6 mates, `solveAssembly`, `checkAssemblyInterference`, `generateAssemblyBom`, `computeExplodedTransforms`, `exportSolvedAssemblyStep`).
- **Pillar 3 — 1-Call Manufacturing DFM & Quote** (PR [#3416](https://github.com/barocss/cad/pull/3416) — **SHIPPED in `beta.2` ✅**): `@barocss/cad-cae/dfm` `analyzeDfm` across 6 processes (`cnc-3axis`, `cnc-5axis`, `injection-mold`, `sheet-metal`, `fdm-3dp`, `sla-3dp`) with `1/10/100` tiers.
- **Pillar 4 — Production 2D Engineering Drawings** (PRs [#3403](https://github.com/barocss/cad/pull/3403), [#3407](https://github.com/barocss/cad/pull/3407), [#3408](https://github.com/barocss/cad/pull/3408), [#3417](https://github.com/barocss/cad/pull/3417) — **SHIPPED in `beta.2` ✅**): Curved Break Views (`/break-view` + `<DrawingSheet breakView />`), Detail Views (`createDetailView`), `#30863` BOM + non-overlapping Balloons (`layoutDrawingBalloons`), ISO 128 Section Hatching, `dimensionTextHeightMm`, `parseDrawingScale`, and `renderDrawingSheetSvg`.
- **Pillar 5 — Three.js & React Three Fiber Zero-Boilerplate Bridge** (PR [#3418](https://github.com/barocss/cad/pull/3418) — **SHIPPED in `beta.2` ✅**): `@barocss/cad-interop/three` (`buildThreeCadGroup`, `updateThreeCadGroup`, `resolveThreeFaceHit`, `createR3fCadBinding`) + 62→10 subpath consolidation ([#3372](https://github.com/barocss/cad/pull/3372)).
- **Pillar 6 — Enterprise Assurance** (PR [#3419](https://github.com/barocss/cad/pull/3419) — **SHIPPED in `beta.2` ✅**): **10,000-seed** deterministic kernel fuzzer (`fuzz:kernel`) and **12/12 Cloudflare Workers / Edge** runtime sandbox verification (`check:edge-runtime`).
- **Direct Manipulation, Smooth Overflow & 30-Tool MCP** (PRs [#3370](https://github.com/barocss/cad/pull/3370), [#3376](https://github.com/barocss/cad/pull/3376), [#3392](https://github.com/barocss/cad/pull/3392), [#3395](https://github.com/barocss/cad/pull/3395)–[#3407](https://github.com/barocss/cad/pull/3407) — **SHIPPED in `beta.2` ✅**): `@barocss/cad/plugin` SPI (`hostUi`), Wave 9 `overflow: 'auto'`, Layer 2 Direct Manipulation & Instant3D, Selective 2D/3D Edge Extrude, Pipe Manifold Shell, `<2 ms` Ellipse Shell, WebGL2/2D/SVG fallback, Next.js SSR, tree-shaking (`-99.8%`), and **30** MCP tools including `export_drawing`.

### Milestone 4 — `v0.5.0` (Assemblies, PMI & Tier-2 Maturity) — **Substantially Shipped Early in `v0.3.0-beta.2` ✅ / Final Polish 🚧**
*Core Milestone 4 deliverables accelerated into `v0.3.0-beta.2`* ([#3363](https://github.com/barocss/cad/issues/3363)):
- **`@barocss/cad/assembly` Mate Solver, Interference, BOM, Exploded Views & AP242 Export** ([#3385](https://github.com/barocss/cad/pull/3385), [#3406](https://github.com/barocss/cad/pull/3406), [#3415](https://github.com/barocss/cad/pull/3415) — **SHIPPED in `beta.2` ✅**) including O(1) scoped assembly anchor/face lookup.
- **STEP AP242 semantic PMI / GD&T roundtrip + PDF GD&T rendering** (PR [#3388](https://github.com/barocss/cad/pull/3388) — **SHIPPED in `beta.2` ✅**).
- **`@barocss/physics` oracle coverage lift**: **41 analytical physics oracles** (PR [#3381](https://github.com/barocss/cad/pull/3381) — **SHIPPED in `beta.2` ✅**).
- **Tier-2 hardening**: 1-call `analyzeDfm` + External FEA/CFD solver bridge SPI + modal/buckling FEA + midsurface L/T/X joints + Pareto DoE (`@barocss/cad-cae`), **56 EN/AISC structural frame profiles + CSV/JSON cut lists** (`@barocss/cad-frames`), and per-bend inner radius recognition (`@barocss/cad-sheet`) — **SHIPPED in `beta.2` ✅**.

### Milestone 5 — `v1.0.0 GA` (Enterprise Stability & SLA) — **In Preparation**
*Production commitment for commercial OEMs, configurator platforms, and cloud CAD APIs:*
- **Enterprise SemVer freeze**: Long-term public API stability guarantees across all 13 MIT packages.
- **4-runtime matrix CI**: Automated verification on every release across **Node.js**, **Chrome**, **Safari**, and **Cloudflare Workers** (12/12 Edge VM sandbox already green in `beta.2`).
- **`100k+` nightly fuzz SLA**: Scaling the 10,000-seed deterministic kernel fuzzer to 100k+ nightly seeds with zero uncaught exceptions (typed [refusal codes](/reference/refusals) only).
- **Design partner validation**: Sign-off with 5 B2B manufacturing/CAD design partners in production.

## 3. Kernel Throughput & Oracle KPI Targets (`v0.1.0 → v1.0.0`)

Measured against [`BENCHMARKS.md`](https://github.com/barocss/cad-docs/blob/main/BENCHMARKS.md) baselines:

| KPI | `v0.1.0` Measured | `v0.3.0-beta.2` Status | `v1.0.0 GA` Target | Tracking Issue |
| --- | ---: | --- | ---: | --- |
| **100-face Analytic Boolean Union** (`boolean-100face-pair`) | `27.8 ms` | **`5.3×` batch/BVH speedup** (#3386) | **`≤ 20 ms`** | [#3361](https://github.com/barocss/cad/issues/3361) |
| **12-edge Box Fillet + 8 Setback Corners** (`box-fillet-12-edges`) | `272.5 ms` cold (`161.0 ms` warmed) | Smooth `overflow: 'auto'` + thin-wall clamp (#3399, #3403) | **`≤ 150 ms`** | [#3361](https://github.com/barocss/cad/issues/3361) |
| **2,000-hole Patterned Plate** (`patterned-plate-holes-2000`) | `489.1 ms` | `0` hangs, `0` Invalid B-Rep (#3402, #3404) | **`≤ 350 ms`** | [#3361](https://github.com/barocss/cad/issues/3361) |
| **Dense 192-Arc Ellipse Shell** | — | **`< 2 ms`** compact open-Bézier walls (#3404) | **`< 2 ms`** | [#3361](https://github.com/barocss/cad/issues/3361) |
| **Enterprise Fuzz & Edge Sandbox** | — | **`10,000`-seed fuzzer + `12/12` Edge/Worker VM PASS** (#3419) | **`100k+` nightly SLA** | [#3362](https://github.com/barocss/cad/issues/3362) |
| **Analytical Curved-Boolean Oracles** (`rb4-oracle` + sweep) | `94 / 94 PASS` | `0` Invalid B-Rep + Waves 12–15 hardening (#3406–#3413) | **`150 / 150 PASS`** | [#3361](https://github.com/barocss/cad/issues/3361) · [#3363](https://github.com/barocss/cad/issues/3363) |

## Next Steps

- Explore all 6 SDK pillars with runnable snippets in [SDK Quickstart & Starters](/guide/starters).
- Connect Claude Code, Codex, or Cursor to all 30 MCP tools in [Claude Code, Codex & Live Studio MCP](/guide/claude-codex-mcp).
- Inspect the live benchmarks in [`BENCHMARKS.md`](https://github.com/barocss/cad-docs/blob/main/BENCHMARKS.md) and [`CHANGELOG.md`](https://github.com/barocss/cad-docs/blob/main/CHANGELOG.md).
