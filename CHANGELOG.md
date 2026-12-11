# Changelog

All notable changes to the `@barocss/*` CAD SDK family and workspace are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html) as detailed in [`VERSIONING.md`](VERSIONING.md).

## [0.3.0-beta.2] - 2026-12-12

Complete **6-Pillar SDK Master Queue** pre-release snapshot across all **13 publishable MIT SDK packages** ([`barocss/cad` `v0.3.0-beta.2`](https://github.com/barocss/cad/releases/tag/v0.3.0-beta.2), PRs `#3406`–`#3421`) plus Waves 12–15 kernel deepening.

### Added — 6-Pillar SDK Master Queue

1. **Fluent Topology Selector DSL (`#3414`, `@barocss/cad/api`)**: Declarative B-Rep queries `.faces().top()`, `.bores()`, `.edges().convex()`, `.concave()`, `.sharedBy(faceA, faceB)`, and `.tangentChain()` eliminating brittle index-based face/edge references.
2. **Parametric Assembly Constraint Solver (`#3415`, `#3421`, `@barocss/cad/assembly`)**: `createAssembly`, 6 mechanical mates (`rigid`, `coincident`, `concentric`, `distance`, `revolute`, `slider`), `solveAssembly`, `checkAssemblyInterference`, `measureMinClearance`, `generateAssemblyBom` (`indented` / `flat` / `per-parent` `#30863`), `computeExplodedTransforms`, and `exportSolvedAssemblyStep` (STEP AP242).
3. **1-Call Manufacturing DFM & Quote (`#3416`, `@barocss/cad-cae/dfm`)**: `analyzeDfm(brepOrPart, { process, material, quantity })` across **6 manufacturing processes** (`cnc-3axis`, `cnc-5axis`, `injection-mold`, `sheet-metal`, `fdm-3dp`, `sla-3dp`) returning actionable `findings`, `metrics`, and itemized `1 / 10 / 100` quantity quote tiers.
4. **Production 2D Engineering Drawings (`#3408`, `#3417`, `@barocss/cad-projection`)**: Magnified Detail Views (`createDetailView`), `#30863` BOM + non-overlapping circular Balloons (`layoutDrawingBalloons`), ISO 128 Section Hatching with inner holes (`generateSectionHatchSegments`), configurable `dimensionTextHeightMm` (`[1, 50]`), flexible `parseDrawingScale`, dome/sphere apex silhouette extrema, and 1:1 sheet SVG parity (`renderDrawingSheetSvg`).
5. **Three.js & React Three Fiber Zero-Boilerplate Bridge (`#3418`, `@barocss/cad-interop/three`)**: `buildThreeCadGroup`, leak-free `updateThreeCadGroup`, `disposeThreeCadGroup`, O(log N) `resolveThreeFaceHit` / `resolveThreeEdgeHit`, zero-allocation `highlightThreeFace`, and zero-hard-dependency `createR3fCadBinding`.
6. **Enterprise Assurance (`#3419`)**: **10,000-seed** deterministic kernel fuzzer (`fuzz:kernel`) with STEP crash fixes, plus **12/12 Cloudflare Workers / Edge** runtime sandbox verification (`check:edge-runtime`).

### Added — Waves 12–15 & CLI/React Parity

- **30-Tool MCP & React `<DrawingSheet breakView />` (`#3407`)**: Added `export_drawing` MCP tool (SVG/PDF/DXF with `breakView`), wired `overflow: 'auto'` into `feature_add` fillet/chamfer, and added `breakView` prop on `@barocss/cad-react`'s `<DrawingSheet />`.
- **Kernel Waves 12–15 (`#3406`, `#3409`, `#3410`, `#3412`, `#3413`)**: IGES open surface/sheet roundtrip, O(1) scoped assembly anchor/face lookup, `@barocss/cad/plugin` `hostUi` metadata, 3+ rail single-wall loft continuity, exact analytic closed sweeps, scaled ellipsoid shell, 3D arc-corner pipes, cone chamfer, drafted ellipse & macro 5 m shells, and Attached Rib TNP preservation.

## [0.3.0-beta.1] - 2026-12-12

Pre-release snapshot across all **13 publishable MIT SDK packages** ([`barocss/cad` `v0.3.0-beta.1`](https://github.com/barocss/cad/releases/tag/v0.3.0-beta.1), 35+ merged PRs `#3370`–`#3405`) delivering Wave 9 Plasticity-style smooth overflow, Layer 2 Direct Manipulation & Instant3D provenance, selective 2D/3D edge extrusion, curved Break Views, multi-cylinder Pipe Manifold Shell, `<2 ms` dense Ellipse Shell, External FEA/CFD solver bridges, ISO 10303-242 semantic PMI, and 56 EN/AISC structural frame profiles.

### Added

- **Wave 9 Plasticity-Style Smooth Overflow (`#3399`, `#3401`)**: Added `overflow?: 'auto' | 'none'` on `Fillet` and `Chamfer` (`@barocss/cad`, `@barocss/cad-model`) to smoothly consume narrow adjacent planar strips or prior bevels instead of failing on leg overflow.
- **Layer 2 Direct Manipulation & Instant3D (`#3395`, `#3398`)**:
  - `@barocss/cad` kernel `classifyEdgeDrag`, `directMoveEdges`, and exact conical frustum direct modeling.
  - `@barocss/cad-model/engine`: `directMoveEdge`, `directMoveFace`, `directResizeCylinder`, `resolveEntityProvenance`, and `applyInstant3dEdit` (in-place upstream feature/parameter editing without growing history).
  - `@barocss/cad-cli` MCP server expanded to **29 structured JSON-RPC 2.0 tools**, adding 5 direct-manipulation tools (`move_edge`, `move_face`, `resize_cylinder`, `inspect_entity_provenance`, `edit_upstream_feature`), 4 CAE tools (`analyze_fea`, `analyze_thermal`, `analyze_dfm`, `analyze_tolerance`), modular domain `skill_reference`, and `--step-log <file.jsonl>` audit logging (`#3373`, `#3384`, `#3390`, `#3398`).
- **Selective 2D Sketch Edge Extrude & Direct 3D Body Edge `surface-extrude` (`#3400`)**: Added `edgeIndices` support on sketch/surface extrusions and direct 3D body-edge `surface-extrude` (`parent` + `edges` + `directionAxis` / `referenceFace`).
- **Curved-Edge Break Views & Drawing Polish (`#3396`, `#3403`)**:
  - Added `@barocss/cad-projection/break-view` (`applyBreakView`, `applyBreakViewToDocument`) clipping lines, exact affine arcs/ellipses, polylines, and vector fills with ISO 128-24 `'zigzag'`, `'curved'`, and `'straight'` break lines for SVG, Vector PDF, and Layered DXF.
  - Added single-view beside-title-block auto-scale and `point-to-line` / `circle-to-circle` engineering dimensions.
- **Pipe Manifold Shell & `<2 ms` Dense Ellipse Shell (`#3404`)**: Multi-cylinder manifold shelling for `Cyl+Cyl` tees, crosses, and Y-junctions; compact open-Bézier wall representation delivering `<2 ms` shelling on 192-arc dense ellipses.
- **External FEA/CFD Bridges, ISO 10303-242 PMI & 56 EN/AISC Frames (`#3388`, `#3390`, `#3394`)**:
  - External FEA/CFD solver bridge SPI, deterministic design sweep / Pareto DoE, midsurface L/T/X joint analysis, and 3D modal & linear buckling FEA (`@barocss/cad-cae`).
  - ISO 10303-242 semantic PMI / GD&T roundtrip and vector PDF GD&T rendering (`@barocss/cad`, `@barocss/cad-projection`).
  - 56 standard EN/AISC structural frame profiles + CSV/JSON cut-list export (`@barocss/cad-frames`), anchored standard parts (`@barocss/cad-parts`), per-bend inner radius sheet recognition (`@barocss/cad-sheet`), and 41 analytical physics oracles (`@barocss/physics`, `#3381`).
- **API & DX Polish (`#3370`, `#3372`, `#3376`, `#3392`)**: Stable `@barocss/cad/plugin` SPI (retiring `./internal/part-kernel`), `@barocss/cad-interop` subpath consolidation (`62 → 10`), `sanitizeExportFileStem`, WebGL2/2D/SVG universal fallback in `@barocss/viewer`, `<DrawingSheet />` + `useCadExport` + App Router SSR safety in `@barocss/cad-react`, and tree-shaking bundle diet (`-99.8%` unused code reduction).

### Fixed & Performance

- **Kernel Matrix Hardening (`#3386`, `#3401`, `#3402`, `#3404`)**: `5.3×` Boolean speedup via multi-tool batching and 2D BVH acceleration; `33 → 0` Invalid B-Rep errors; `3 → 0` kernel hangs; `-91%` SDK command false positives; thin-wall shelled fillet/chamfer default radius clamping (`< t/2`).

## [0.2.0] - 2026-12-11

Expanded the MIT SDK family from 11 to **13 publishable packages** (restoring `@barocss/cad-model` and `@barocss/cad-cli`), shipped pure-TypeScript vector PDF and layered 2D DXF drawing exports, added a non-blocking Web Worker RPC layer, and hardened IGES 5.3 and surfacing geometry (`barocss/cad` [`v0.2.0`](https://github.com/barocss/cad/releases/tag/v0.2.0)).

### Published MIT SDK Packages (`0.2.0` — 13 Packages)

Added to the lockstep `0.2.0` release alongside the original 11 packages:
- `@barocss/cad-model` — Parametric `.bcad` document model, sketch constraints, assemblies, drawings & robotics (`./api`, `./doc`, `./engine`, `./sketch`, `./assembly`, `./drawing`, `./mfg`, `./robot`)
- `@barocss/cad-cli` — Headless `barocss-cad` CLI and structured stdio JSON-RPC 2.0 MCP server (`barocss-cad mcp --structured`)

### Added

- **Pure-TS Vector PDF & Layered 2D DXF Drawing Exports (`#3360`, `#3365`)**:
  - `@barocss/cad-projection/pdf` (`renderPdf`, `renderPdfBytes`): Zero-native-dependency PDF 1.4 drawing sheet writer supporting ISO A4–A0 / ANSI A–D sizes, ISO 5455 scales, third/first-angle ISO 128-30 projection symbol, dashed hidden lines, auto centerlines, dimensions, section hatches, BOM table, and toggleable title block metadata.
  - `@barocss/cad-projection/dxf` (`exportDrawingDxf`, `buildDrawingDxfDocument`): Deterministic ASCII DXF 2000+ (`AC1015`) & R12 (`AC1009`) 2D drawing exporter with canonical layers (`VISIBLE`, `HIDDEN`, `CENTER`, `DIM`, `SECTION_HATCH`, `BORDER`), verified via `parseDxf` roundtrip.
- **Non-Blocking `@barocss/cad/worker` RPC & Public API Surface Guard (`#3361`, `#3367`)**:
  - Added `@barocss/cad/worker` (`createCadWorkerClient`, `createCadWorkerHandler`) over standard Web `Worker`, `MessagePort`, and Node `worker_threads` with `AbortSignal` cancellation, progress callbacks, timeouts, and structured `KernelError` serialization.
  - Added `scripts/check-api-surface.mjs` snapshot guard across all 13 MIT SDKs (`143` subpaths).
- **13-Package Standalone Tarball Support (`#3368`)**: Restored `@barocss/cad-model` and `@barocss/cad-cli` as standalone `dist/` ESM + `.d.ts` tarballs with zero raw `src/` leaks.

### Fixed

- **IGES 5.3 Unclamped B-Spline Boehm Clamping & Multiplicity Pruning (`#3366`)**: Replaced outer-knot overwrites in `normalizeClampedKnots` with exact Boehm knot insertion, pruned interior multiplicity `> degree`, and preserved standalone surface DE labels.
- **Far-from-Origin Invariance (`#3366`)**: Centroid-shifted linear solves and surface fairing in `fitSetbackG1Patch` (`setback-fit.ts`) and `fairSurface` (`class-a-surfacing.ts`) so patches remain invariant at `(100000, -50000, 25000)`.
- **Directional UV Seed Grid & Cross-Platform Hardening (`#3364`, `#3366`)**: Adapted `surfaceTriangles` UV seed density per direction in `brep-tessellate.ts`, replaced hardcoded macOS evidence paths with `os.tmpdir()` (`test:consumer` passes on Linux & macOS), aligned `CAD_REFUSAL_CODES`, and brought `@barocss/cad` ESLint to `0` errors.

## [0.1.0] - 2026-12-11

First official SemVer release across all **11 publishable MIT SDK packages**, graduating from `0.0.0` development manifests with verified npm tarball packing, consumer smoke tests, empirical kernel benchmarks, and automated GitHub Release + npm OIDC Trusted Publishing workflows.

### Published MIT SDK Packages (`0.1.0`)

- `@barocss/cad` — Pure-TypeScript exact B-Rep & NURBS solid/surface kernel (zero WASM)
- `@barocss/cad-frames` — Structural frames, weldments, standard section tables, gussets & cut lists
- `@barocss/cad-sheet` — Sheet-metal flanges/hems/jogs, K-factor flat-pattern DXF unfolding & nesting
- `@barocss/cad-parts` — Standard mechanical parts (gears, drives, shafts, bearings, springs, cams, ISO 286 fits)
- `@barocss/cad-cae` — FEA, thermal/CFD, 3/5-axis CAM, DFM, mold, tolerance & robotics solvers
- `@barocss/cad-interop` — Three.js / Babylon.js / Pixi3D adapters, GLB/packet codecs, KiCad PCB & STEP healing
- `@barocss/cad-projection` — Deterministic headless 2D HLR vector SVG & CPU PNG technical drawing projection
- `@barocss/physics` — Bounded fixed-step engineering physics checks
- `@barocss/gpu` — WebGPU PBR renderer, MatCap shading, shadows & DFM compute analyses
- `@barocss/viewer` — Framework-agnostic CAD review viewport, selection, inspection & snapshots
- `@barocss/cad-react` — Declarative JSX CAD modeling with `<CadViewport />` & `<CadDrawing />`

### Added

- **CAD Exchange — ASCII DXF R12/2000+ Importer** (`#3224`): Parses `LINE`, `ARC`, `CIRCLE`, `LWPOLYLINE`, `POLYLINE`/`VERTEX`, `SPLINE`, `ELLIPSE`, `INSERT`/`BLOCK` transforms, and layers into clean 2D sketch loops with Studio drag-and-drop & auto-extrude support (`#3330`).
- **CAD Exchange — General IGES 5.3 Importer** (`#3220`): Imports Trimmed Parametric Surfaces (`142`/`144`), Manifold Solid B-Rep Objects (`186`), Transformation Matrices (`124`), and analytic curves/surfaces into exact B-Rep solids and Studio workflows.
- **Fillet, Chamfer & Shell Expansion** (`#3227`):
  - Translational chamfers (`equal`, `d1/d2`, `distance+angle`, convex & concave) on straight `plane × cylinder` and `cylinder × cylinder` edges.
  - General B-Rep shell fallback expanding shelling to partial-turn straight-profile revolves, swept elbows/tubes with profile holes & side openings, curved side walls, and multi-slab filleted solids.
  - Published capability matrix in [`packages/barocss-cad/docs/fillet-shell-capabilities.md`](packages/barocss-cad/docs/fillet-shell-capabilities.md).
- **General Boolean Conformance & RB Fuzz Corpus** (`#3225`):
  - 8 analytical conformance fixtures (`packages/barocss-cad/conformance/rb5-boolean/`) covering coplanar overlap/abutment, tilted coplanar subtraction, oblique Steinmetz cylinders, partial penetration, internal tangency, Viviani sphere-cylinder intersection, and coincident freeform NURBS sub-patch subtraction.
  - 6 committed RB fuzz fixtures (`fuzz-3225-*`) + `degenerateBooleanCaseOf` generator and capability contract in [`packages/barocss-cad/docs/boolean-capabilities.md`](packages/barocss-cad/docs/boolean-capabilities.md).
- **Empirical Kernel Benchmarks & Oracle Report** (`#3228`): Published reproducible benchmarks in [`packages/barocss-cad/BENCHMARKS.md`](packages/barocss-cad/BENCHMARKS.md) — **4/4 core throughput targets PASS**, **94/94 curved-Boolean oracles PASS** (`max rel err 2.65e-8`), and **7/7 STEP roundtrip checks PASS**.
- **Release Infrastructure & SemVer Policy** (`#3229`, `#3332`):
  - Added [`VERSIONING.md`](VERSIONING.md) and [`CHANGELOG.md`](CHANGELOG.md).
  - Hardened `scripts/check-release-pack.mjs` and `scripts/release-notes.mjs` to enforce lockstep non-`0.0.0` SemVer, zero `workspace:*` leaks, zero `node:*` browser-runtime imports, zero `src/` leaks, and release tag parity.
  - Added path-filtered affected CI lanes (`scripts/ci-affected.mjs`) to skip unrelated runners (`#3338`).

### Performance

- **12-Edge Box Fillet (`5.8×` faster)** (`#3227`): Reduced `box-fillet-12-edges` from `935.5 ms` to `272.5 ms` cold (`161.0 ms` warmed, `-82.8%`) via zero-allocation `CurveEval2.into` evaluators, cached canonical orthogonal corner tool templates, O(1) linear edge reach, and conservative AABB half-space culling on `plane × sphere` cuts.

### Fixed

- **Coincident Freeform NURBS Sub-Patch Booleans** (`#3225`): Replaced symmetric sample-only coincidence checks in `analytic-boolean.ts` with asymmetric 2D non-collinear `overlapOn` detection so small coincident NURBS sub-patches lying strictly between a host face's 5×5 sample grid stations cut cleanly with exact volume conservation (`1e-6`).
- **Release Packaging Hygiene** (`#3332`): Removed stale private dependencies, verified all 11 SDK tarballs pack cleanly with valid `dist/` export targets, and aligned `CAD_KERNEL_VERSION` with `@barocss/cad` `0.1.0`.
