---
title: SDK Master Roadmap (v0.1.0 → v1.0.0 GA)
description: Public release roadmap for the 11 MIT @barocss/* CAD SDKs from v0.1.0 through v1.0.0 GA — covering PDF/DXF drawing sheets, IGES 5.3 & Persistent Naming v2, API/DX polish, Assemblies & PMI, and enterprise SLA targets.
---

# SDK Master Roadmap (`v0.1.0 → v1.0.0 GA`)

All **11 publishable MIT `@barocss/*` SDK packages** ship under lockstep SemVer (`0.MINOR.PATCH`) during the `0.x` series on the path to **`1.0.0 GA`** ([Versioning & Release Policy](https://github.com/barocss/cad-docs/blob/main/VERSIONING.md) · [v0.1.0 Quickstart & Starters](/guide/starters)).

## 1. 11-SDK Portfolio (Tier 1 & Tier 2)

| Tier | Package | Role | Docs |
| --- | --- | --- | --- |
| **Tier 1 (Core)** | `@barocss/cad` | Pure-TS B-Rep & NURBS kernel, Booleans, fillets/shells, STEP/IGES/STL/DXF I/O | [CAD Kernel](/packages/cad/) |
| **Tier 1 (Core)** | `@barocss/cad-projection` | Deterministic headless 2D HLR vector SVG, PNG, PDF & DXF drawing projection | [CAD Projection](/packages/cad-projection/) |
| **Tier 1 (Core)** | `@barocss/cad-interop` | Three.js / Babylon.js / Pixi3D / R3F adapters, GLB codecs, KiCad PCB & STEP healing | [CAD Interop](/packages/cad-interop/) |
| **Tier 2 (Domain)** | `@barocss/cad-frames` | Structural frames, weldments, standard section tables, gussets & cut lists | [Frames](/studio/frames) |
| **Tier 2 (Domain)** | `@barocss/cad-sheet` | Sheet-metal flanges/hems/jogs, K-factor flat DXF unfolding & nesting | [Sheet Metal](/how/sheet-metal) |
| **Tier 2 (Domain)** | `@barocss/cad-parts` | Gears, drives, shafts, bearings, springs, cams, hardware & ISO 286 fits | [Mechanical Parts](/studio/modeling/mechanical-parts) |
| **Tier 2 (Domain)** | `@barocss/cad-cae` | FEA, thermal/CFD, 3/5-axis CAM, DFM, mold, tolerance & robotics solvers | [Simulate & Manufacturing](/studio/simulate) |
| **Tier 2 (Runtime)** | `@barocss/physics` | Bounded fixed-step engineering physics checks | [Physics](/packages/physics/) |
| **Tier 2 (Rendering)** | `@barocss/gpu` | WebGPU PBR renderer, MatCap shading, shadows & DFM compute passes | [GPU](/packages/gpu/) |
| **Tier 2 (Rendering)** | `@barocss/viewer` | Framework-agnostic CAD viewport, picking, inspection & review snapshots | [Viewer](/packages/viewer/) |
| **Tier 2 (UI SDK)** | `@barocss/cad-react` | Declarative JSX CAD DSL (`/dsl`), hooks & `<CadViewport />` / `<CadDrawing />` (`/sdk`) | [CAD React](/packages/cad-react/) · [SDK](/packages/cad-react/sdk) |

## 2. Five Release Milestones (`v0.1.1 → v1.0.0 GA`)

### Milestone 1 — `v0.1.1` (Hardening)
*Immediate cross-platform release & CI hygiene following `v0.1.0`:*
- **Cross-platform `test:consumer` parity**: Remove macOS-specific evidence paths so `pnpm --filter @barocss/cad test:consumer` passes identically on Linux CI runners and macOS.
- **Zero-error lint gate**: Resolve remaining `@barocss/cad` lint issues so `pnpm --filter @barocss/cad lint` exits `0`.
- **`.d.ts` API diff guard**: Automated public declaration diff check across all 11 MIT SDKs to prevent accidental breaking changes in patch releases.

### Milestone 2 — `v0.2.0` (Manufacturing & Kernel Power-Up)
*Two parallel engineering tracks delivering production manufacturing exports and core B-Rep resilience:*

- **Track A — Vector PDF & Layered 2D DXF Drawings** ([#3360](https://github.com/barocss/cad/issues/3360)):
  - **`@barocss/cad-projection/pdf`**: Pure-TypeScript, zero-native-dependency vector PDF 1.4 drawing sheet writer (ISO A4/A3/ANSI sizes, title block, scale, projection symbol, multi-view orthographics + iso, visible/hidden/centerline dash patterns, dimension labels, and optional BOM table).
  - **`@barocss/cad-projection/dxf`**: Deterministic ASCII DXF R12/2000+ 2D drawing exporter with standard CAD layers (`VISIBLE`, `HIDDEN`, `CENTER`, `DIM`, `SECTION_HATCH`, `BORDER`), verified via roundtrip `parseDxf`.
- **Track B — IGES 5.3, Naming v2, Fillet Speed & Non-Blocking Worker** ([#3361](https://github.com/barocss/cad/issues/3361)):
  - **General IGES 5.3 trimmed surfaces**: Complete support across Entities `100`, `102`, `110`, `124`, `126`, `128`, `142`, and `144`.
  - **Persistent Topological Naming v2**: Higher survival rates for downstream face/edge references through feature edits and parameter sweeps.
  - **Fillet & shell expansion**: Speed up `box-fillet-12-edges` to `≤ 200 ms` and expand rolling-ball / shell coverage.
  - **Non-blocking `@barocss/cad/worker` RPC**: Web Worker / Worker Thread RPC client with `AbortSignal` cancellation for responsive UI configurators.

### Milestone 3 — `v0.3.0` (API Cleanup & DX — Pre-npm Launch Gate)
*Ergonomic public API polish before broad npm promotion* ([#3362](https://github.com/barocss/cad/issues/3362)):
- **Stable `@barocss/cad/plugin` SPI**: Formalize the domain extension interface and retire `./internal/part-kernel`.
- **`@barocss/cad-interop` subpath consolidation**: Streamline `62 → ≤ 10` clean public subpaths and ship a dedicated React Three Fiber (`R3F`) helper.
- **Automatic WebGL2 / 2D SVG fallback**: Seamless `@barocss/viewer` + `@barocss/gpu` fallback when WebGPU is unavailable (Firefox, Safari, headless/VM environments).
- **Tree-shaking budget**: Keep `@barocss/cad/api` under **`≤ 500 KB` gzip** for fast browser storefront bundles.
- **Next.js App Router SSR & configurator DX (`@barocss/cad-react`)**: SSR-safe imports, configurator hooks (`useCadSelection`, `useCadMeasure`, `useCadExport`), and `<DrawingSheet />`.

### Milestone 4 — `v0.5.0` (Assemblies, PMI & Tier-2 Maturity)
*Multi-body mechanical assemblies, semantic GD&T, and hardened domain solvers* ([#3363](https://github.com/barocss/cad/issues/3363)):
- **`@barocss/cad/assembly`**: Mate constraint solver and exact B-Rep interference / clearance checks.
- **STEP AP242 semantic PMI / GD&T roundtrip**: Preserve datums, geometric tolerances, and annotations across import/export.
- **`@barocss/physics` oracle coverage lift**: Expand analytical/reference physics verification from `4 → 40+` oracle tests.
- **Tier-2 hardening**: Production manufacturing rule packs across `@barocss/cad-cae` DFM, `@barocss/cad-sheet`, and `@barocss/cad-frames`.

### Milestone 5 — `v1.0.0 GA` (Enterprise Stability & SLA)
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

- Build with the current release today in [SDK v0.1.0 Quickstart & Starters](/guide/starters).
- Inspect the live benchmarks in [`BENCHMARKS.md`](https://github.com/barocss/cad-docs/blob/main/BENCHMARKS.md) and release rules in [`VERSIONING.md`](https://github.com/barocss/cad-docs/blob/main/VERSIONING.md).
- Follow milestone progress on [`barocss/cad` Issues](https://github.com/barocss/cad/issues).
