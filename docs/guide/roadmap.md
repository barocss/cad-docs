---
title: SDK Master Roadmap (v0.1.0 → v1.0.0 GA)
description: Public release roadmap for the 13 MIT @barocss/* CAD SDKs from v0.1.0 through v1.0.0 GA — with v0.2.0 SHIPPED (PDF/DXF drawing sheets, IGES 5.3 Boehm clamping, /worker RPC, cad-model & cad-cli) and v0.3.0 In Progress.
---

# SDK Master Roadmap (`v0.1.0 → v1.0.0 GA`)

All **13 publishable MIT `@barocss/*` SDK packages** ship under lockstep SemVer (`0.MINOR.PATCH`) during the `0.x` series on the path to **`1.0.0 GA`** ([Versioning & Release Policy](https://github.com/barocss/cad-docs/blob/main/VERSIONING.md) · [Latest Release `v0.2.0`](https://github.com/barocss/cad/releases/tag/v0.2.0) · [Quickstart & Starters](/guide/starters)).

## 1. 13-SDK Portfolio (Tier 1 & Tier 2)

| Tier | Package | Role | Docs |
| --- | --- | --- | --- |
| **Tier 1 (Core)** | `@barocss/cad` | Pure-TS B-Rep & NURBS kernel, Booleans, fillets/shells, STEP/IGES/STL/DXF I/O, `/worker` RPC | [CAD Kernel](/packages/cad/) |
| **Tier 1 (Core)** | `@barocss/cad-projection` | Deterministic headless 2D HLR vector SVG, PNG, `/pdf` & `/dxf` drawing projection | [CAD Projection](/packages/cad-projection/) |
| **Tier 1 (Core)** | `@barocss/cad-interop` | Three.js / Babylon.js / Pixi3D / R3F adapters, GLB codecs, KiCad PCB & STEP healing | [CAD Interop](/packages/cad-interop/) |
| **Tier 1 (Core)** | `@barocss/cad-model` | Parametric `.bcad` document model, sketch constraints, assemblies, drawings & robotics | [CAD Model](/packages/cad-model/) |
| **Tier 2 (Domain)** | `@barocss/cad-frames` | Structural frames, weldments, standard section tables, gussets & cut lists | [Frames](/studio/frames) |
| **Tier 2 (Domain)** | `@barocss/cad-sheet` | Sheet-metal flanges/hems/jogs, K-factor flat DXF unfolding & nesting | [Sheet Metal](/how/sheet-metal) |
| **Tier 2 (Domain)** | `@barocss/cad-parts` | Gears, drives, shafts, bearings, springs, cams, hardware & ISO 286 fits | [Mechanical Parts](/studio/modeling/mechanical-parts) |
| **Tier 2 (Domain)** | `@barocss/cad-cae` | FEA, thermal/CFD, 3/5-axis CAM, DFM, mold, tolerance & robotics solvers | [Simulate & Manufacturing](/studio/simulate) |
| **Tier 2 (Runtime)** | `@barocss/physics` | Bounded fixed-step engineering physics checks | [Physics](/packages/physics/) |
| **Tier 2 (Rendering)** | `@barocss/gpu` | WebGPU PBR renderer, MatCap shading, shadows & DFM compute passes | [GPU](/packages/gpu/) |
| **Tier 2 (Rendering)** | `@barocss/viewer` | Framework-agnostic CAD viewport, picking, inspection & review snapshots | [Viewer](/packages/viewer/) |
| **Tier 2 (UI SDK)** | `@barocss/cad-react` | Declarative JSX CAD DSL (`/dsl`), hooks & `<CadViewport />` / `<CadDrawing />` (`/sdk`) | [CAD React](/packages/cad-react/) · [SDK](/packages/cad-react/sdk) |
| **Tier 2 (CLI / MCP)** | `@barocss/cad-cli` | Headless `barocss-cad` CLI & structured stdio JSON-RPC 2.0 MCP server (`barocss-cad mcp`) | [CLI & MCP](/agent/cli) |

## 2. Five Release Milestones (`v0.1.1 → v1.0.0 GA`)

### Milestone 1 — `v0.1.1` (Hardening) — **SHIPPED ✅**
*Landed in [`v0.2.0`](https://github.com/barocss/cad/releases/tag/v0.2.0) (PR [#3364](https://github.com/barocss/cad/pull/3364) & [#3367](https://github.com/barocss/cad/pull/3367)):*
- **Cross-platform `test:consumer` parity**: Replaced hardcoded macOS evidence paths with `os.tmpdir()` (`BAROCSS_EVIDENCE_DIR`) so `pnpm --filter @barocss/cad test:consumer` passes on Linux CI runners and macOS.
- **Zero-error lint gate**: Resolved all `@barocss/cad` ESLint issues (`pnpm --filter @barocss/cad lint` exits `0`) and aligned `CAD_REFUSAL_CODES` parity.
- **Public API surface `.d.ts` guard**: Automated `scripts/check-api-surface.mjs` snapshot check across all 13 MIT SDKs (`143` subpaths).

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

### Milestone 3 — `v0.3.0` (API Cleanup & DX — Pre-npm Launch Gate) — **In Progress 🚧**
*Ergonomic public API polish before broad npm promotion* ([#3362](https://github.com/barocss/cad/issues/3362)):
- **Stable `@barocss/cad/plugin` SPI**: Formalize the domain extension interface and retire `./internal/part-kernel`.
- **`@barocss/cad-interop` subpath consolidation**: Streamline `62 → ≤ 10` clean public subpaths and ship a dedicated React Three Fiber (`R3F`) helper.
- **Automatic WebGL2 / 2D SVG fallback**: Seamless `@barocss/viewer` + `@barocss/gpu` fallback when WebGPU is unavailable (Firefox, Safari, headless/VM environments).
- **Tree-shaking budget**: Keep `@barocss/cad/api` under **`≤ 500 KB` gzip** for fast browser storefront bundles.
- **Next.js App Router SSR & configurator DX (`@barocss/cad-react`)**: SSR-safe imports, configurator hooks (`useCadSelection`, `useCadMeasure`, `useCadExport`), and `<DrawingSheet />`.

### Milestone 4 — `v0.5.0` (Assemblies, PMI & Tier-2 Maturity) — **Planned**
*Multi-body mechanical assemblies, semantic GD&T, and hardened domain solvers* ([#3363](https://github.com/barocss/cad/issues/3363)):
- **`@barocss/cad/assembly`**: Mate constraint solver and exact B-Rep interference / clearance checks.
- **STEP AP242 semantic PMI / GD&T roundtrip**: Preserve datums, geometric tolerances, and annotations across import/export.
- **`@barocss/physics` oracle coverage lift**: Expand analytical/reference physics verification from `4 → 40+` oracle tests.
- **Tier-2 hardening**: Production manufacturing rule packs across `@barocss/cad-cae` DFM, `@barocss/cad-sheet`, and `@barocss/cad-frames`.

### Milestone 5 — `v1.0.0 GA` (Enterprise Stability & SLA) — **Planned**
*Production commitment for commercial OEMs, configurator platforms, and cloud CAD APIs:*
- **Enterprise SemVer freeze**: Long-term public API stability guarantees across all Tier 1 and Tier 2 packages.
- **4-runtime matrix CI**: Automated verification on every release across **Node.js**, **Chrome**, **Safari**, and **Cloudflare Workers**.
- **`100k+` nightly fuzz SLA**: Continuous randomized geometry & Boolean fuzzing with zero uncaught exceptions (typed [refusal codes](/reference/refusals) only).
- **Design partner validation**: Sign-off with 5 B2B manufacturing/CAD design partners in production.

## 3. Kernel Throughput & Oracle KPI Targets (`v0.1.0 → v1.0.0`)

Measured against [`BENCHMARKS.md`](https://github.com/barocss/cad-docs/blob/main/BENCHMARKS.md) baselines:

| KPI | `v0.1.0` Measured | `v1.0.0 GA` Target | Tracking Issue |
| --- | ---: | ---: | --- |
| **100-face Analytic Boolean Union** (`boolean-100face-pair`) | `27.8 ms` | **`≤ 20 ms`** | [#3361](https://github.com/barocss/cad/issues/3361) |
| **12-edge Box Fillet + 8 Setback Corners** (`box-fillet-12-edges`) | `272.5 ms` cold (`161.0 ms` warmed) | **`≤ 150 ms`** | [#3361](https://github.com/barocss/cad/issues/3361) |
| **2,000-hole Patterned Plate** (`patterned-plate-holes-2000`) | `489.1 ms` | **`≤ 350 ms`** | [#3361](https://github.com/barocss/cad/issues/3361) |
| **Analytical Curved-Boolean Oracles** (`rb4-oracle` + sweep) | `94 / 94 PASS` | **`150 / 150 PASS`** | [#3361](https://github.com/barocss/cad/issues/3361) · [#3363](https://github.com/barocss/cad/issues/3363) |

## Next Steps

- Build with `v0.2.0` today in [SDK Quickstart & Starters](/guide/starters).
- Inspect the live benchmarks in [`BENCHMARKS.md`](https://github.com/barocss/cad-docs/blob/main/BENCHMARKS.md) and [`CHANGELOG.md`](https://github.com/barocss/cad-docs/blob/main/CHANGELOG.md).
- Follow `v0.3.0` (`#3362`) and `v0.5.0` (`#3363`) progress on [`barocss/cad` Issues](https://github.com/barocss/cad/issues).
