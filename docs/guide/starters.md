---
title: SDK v0.1.0 Quickstart & Killer Starters
description: 1-line install for @barocss/cad@0.1.0 (zero WASM), empirical kernel benchmark scorecard, and full walkthroughs for the 3 MIT starter kits (React Product Configurator, DXF CNC Quoter, and AI Code-to-STEP Loop).
---

# SDK v0.1.0 Quickstart & Killer Starters

Ship deterministic 3D B-Rep modeling, exact 2D hidden-line drawings, and ISO 10303 STEP AP242 export in Node.js, browsers, and edge workers — in **100% pure TypeScript ESM with zero WebAssembly**.

All **11 MIT `@barocss/*` SDK packages** share lockstep version `0.1.0` ([Versioning & Release Policy](https://github.com/barocss/cad-docs/blob/main/VERSIONING.md) · [Changelog](https://github.com/barocss/cad-docs/blob/main/CHANGELOG.md)).

## 1. One-Line Install (`@barocss/cad@0.1.0`)

Install the core kernel, 2D HLR projection engine, and React/JSX CAD DSL directly from npm or pin the signed `v0.1.0` GitHub Release tarballs:

::: code-group

```bash [npm / pnpm (v0.1.0)]
npm install @barocss/cad@0.1.0 @barocss/cad-projection@0.1.0 @barocss/cad-react@0.1.0
```

```bash [GitHub Release Tarballs (v0.1.0)]
npm install \
  https://github.com/barocss/cad/releases/download/v0.1.0/barocss-cad-0.1.0.tgz \
  https://github.com/barocss/cad/releases/download/v0.1.0/barocss-cad-projection-0.1.0.tgz \
  https://github.com/barocss/cad/releases/download/v0.1.0/barocss-cad-react-0.1.0.tgz
```

```json [pnpm.overrides (Tarball Pinning)]
{
  "pnpm": {
    "overrides": {
      "@barocss/cad": "https://github.com/barocss/cad/releases/download/v0.1.0/barocss-cad-0.1.0.tgz",
      "@barocss/cad-projection": "https://github.com/barocss/cad/releases/download/v0.1.0/barocss-cad-projection-0.1.0.tgz",
      "@barocss/cad-react": "https://github.com/barocss/cad/releases/download/v0.1.0/barocss-cad-react-0.1.0.tgz"
    }
  }
}
```

:::

### Minimal End-to-End Example (Node 22 / Browser)

```ts
import { checkBrep, evaluateCadPart, outputOf } from '@barocss/cad';
import { param, part } from '@barocss/cad/api';
import { exportStep } from '@barocss/cad/io';
import { projectFourViews, renderSvg } from '@barocss/cad-projection';

const flange = part('QuickstartFlange')
  .parameter('width', 90)
  .parameter('depth', 64)
  .parameter('thickness', 10)
  .box({ w: param('width'), d: param('depth'), h: param('thickness') })
  .fillet(b => b.edges().along('z'), { radius: 6 })
  .hole(b => b.faces().facing('+z'), { x: 45, y: 32, d: 24 });

const snapshot = evaluateCadPart(flange.doc);
const brep = outputOf(snapshot, flange.bodies()[0]).brep;

const audit = checkBrep(brep, { strict: true }); // { valid: true, ... }
const mass = flange.mass({ density: 2.7 });       // Al 6061 volume (mm³) & mass (g)
const step = exportStep(brep, { name: 'QuickstartFlange', schema: 'AP242' });
const svg = renderSvg(projectFourViews([brep], { hidden: true }), { width: 720, height: 480, hidden: true });
```

## 2. Verified Kernel Benchmark Scorecard (`v0.1.0`)

Measured on Apple M3 Max (Node.js v22.19.0) and recorded in [`BENCHMARKS.md`](https://github.com/barocss/cad-docs/blob/main/BENCHMARKS.md) — **zero WASM payload**, **3,446 KB** unpacked `@barocss/cad` tarball, **sub-50 ms** cold start:

| Benchmark / Oracle Gate | Target | Verified Measurement | Strict `checkBrep` |
| --- | --- | --- | :---: |
| **100-face Analytic Boolean Union** (`boolean-100face-pair`) | ≤ 100 ms | **27.8 ms** (214 faces) | PASS |
| **2,000-hole Patterned Plate** (`patterned-plate-holes-2000`) | ≤ 10000 ms, ≤ 1024 MB | **489.1 ms**, 214 MB heap (4,006 faces) | PASS |
| **12-edge Box Fillet + 8 Setbacks** (`box-fillet-12-edges`) | ≤ 300 ms | **272.5 ms cold / 161.0 ms warmed** (`5.8×` vs. 935.5 ms) | PASS |
| **Boolean-Chain Scaling Slope** (12 / 24 / 48 bosses) | slope ≤ 1.2 | **1.14** (61.8 / 118.6 / 301.1 ms) | PASS |
| **Curved-Boolean Analytical Oracles** (`rb4-oracle` + corpus sweep) | 100% pass | **94 / 94 PASS** (max rel. vol. err `2.65e-8`) | PASS |
| **STEP AP214 Roundtrip Verification** (7 corpus solids) | Exact volume | **7 / 7 PASS** (max rel. vol. drift `2.68e-16`) | PASS |
| **DXF Parse → 3D B-Rep Extrude** (`dxf-import-extrude`, 6 holes) | — | **13.5 ms** (20 faces) | PASS |
| **Curved 2D HLR Projection** (`hidden-lines-tee60`) | — | **42.8 ms** (21 faces) | PASS |

## 3. Three Killer Starters (`starters/`)

Every starter lives in [`starters/`](https://github.com/barocss/cad-docs/tree/main/starters) using only the public MIT `@barocss/*` `0.1.0` SDKs:

| Starter | Use Case | Packages | Key Output |
| --- | --- | --- | --- |
| [**1. React 3D Product Configurator**](https://github.com/barocss/cad-docs/tree/main/starters/react-product-configurator) | E-commerce & hardware configurators | `@barocss/cad`, `@barocss/cad-projection`, `@barocss/cad-react` | 127-line `<CadEmbed mode="split" />`, live Al 6061 mass, STEP AP242 download |
| [**2. DXF-to-3D CNC Sheet/Plate Quoter**](https://github.com/barocss/cad-docs/tree/main/starters/dxf-cnc-quoter) | Instant CNC / laser quoting portals | `@barocss/cad`, `@barocss/cad-projection` | DXF → B-Rep solid, 4 DFM checks, multi-material quote, STEP + 4-view SVG |
| [**3. AI Code-to-STEP Agent Loop**](https://github.com/barocss/cad-docs/tree/main/starters/ai-code-to-step-loop) | Deterministic LLM CAD sandboxes | `@barocss/cad`, `@barocss/cad-projection`, `@barocss/cad-react/dsl` | Self-repairing JSX CAD loop with `checkBrep` + wall/mass gates + STEP + SVG |

---

### Starter 1 — React 3D Product Configurator

Build a full browser-native 3D + 2D configurator with parameter sliders, real-time Aluminum 6061 (`2.7 g/cm³`) mass calculation, and one-click **STEP AP242** export.

- **Source directory**: [`starters/react-product-configurator/`](https://github.com/barocss/cad-docs/tree/main/starters/react-product-configurator)
- **UI component**: [`ConfiguratorApp.tsx`](https://github.com/barocss/cad-docs/blob/main/starters/react-product-configurator/ConfiguratorApp.tsx) (127 lines)
- **Headless evaluator**: [`configurator-model.ts`](https://github.com/barocss/cad-docs/blob/main/starters/react-product-configurator/configurator-model.ts)
- **Manifest & guide**: [`package.json`](https://github.com/barocss/cad-docs/blob/main/starters/react-product-configurator/package.json) · [`README.md`](https://github.com/barocss/cad-docs/blob/main/starters/react-product-configurator/README.md)

**How it works:**
1. Declare parametric solid geometry in JSX using `<Part>`, `<Hole>`, `<Fillet>`, `<Box>`, and `param()` from `@barocss/cad-react/dsl`.
2. Pass the element and `PARAMETER_DEFINITIONS` into `<CadEmbed mode="split" drawingView="four" hiddenLines showParameters />` from `@barocss/cad-react/sdk` to render a synchronized WebGPU 3D viewport and 4-view 2D HLR drawing.
3. Read live `CadPartSnapshot` updates via `onSnapshotChange` to compute mass with `massPropertiesOf(outputOf(snapshot, 'bore'), ALUMINUM_6061_DENSITY_G_CM3)` and export manufacturing STEP files with `exportStep(solid.brep, { name: 'ConfiguredFlange', schema: 'AP242' })`.
4. Reuse `evaluateConfiguratorPart()` from `configurator-model.ts` on the server or in tests for strict `checkBrep(brep, { strict: true })`, STEP, and 4-view SVG generation without a browser DOM.

---

### Starter 2 — DXF-to-3D CNC Sheet/Plate Quoter

Turn a customer's 2D ASCII DXF R12/2000+ profile into a watertight 3D B-Rep solid, automated DFM report, CNC unit price quote, STEP AP242 file, and 4-view 2D HLR engineering drawing.

- **Source directory**: [`starters/dxf-cnc-quoter/`](https://github.com/barocss/cad-docs/tree/main/starters/dxf-cnc-quoter)
- **Quoter engine**: [`quoter.ts`](https://github.com/barocss/cad-docs/blob/main/starters/dxf-cnc-quoter/quoter.ts)
- **CLI runner**: [`cli.mjs`](https://github.com/barocss/cad-docs/blob/main/starters/dxf-cnc-quoter/cli.mjs)
- **Sample DXF & manifest**: [`sample-bracket.dxf`](https://github.com/barocss/cad-docs/blob/main/starters/dxf-cnc-quoter/sample-bracket.dxf) · [`package.json`](https://github.com/barocss/cad-docs/blob/main/starters/dxf-cnc-quoter/package.json) · [`README.md`](https://github.com/barocss/cad-docs/blob/main/starters/dxf-cnc-quoter/README.md)

**Run the CLI:**

```bash
cd starters/dxf-cnc-quoter
npm install
node cli.mjs sample-bracket.dxf --thickness 6 --material al6061 --qty 10 --out ./quote-out
```

**How `quoteDxfPart` works:**
1. Parses ASCII DXF geometry with `parseDxf` and converts closed outer/inner loops via `dxfToSketchCurves` from `@barocss/cad/io`.
2. Extrudes the primary profile and internal holes into a 3D solid via `evaluateCadPart`, then verifies watertight topology (`checkBrep(solid.brep, { strict: true })`) and mass (`massPropertiesOf`).
3. Runs four automated DFM checks (`BREP_WATERTIGHT`, `THICKNESS_RANGE`, `STOCK_ENVELOPE`, `HOLE_FEATURE_COUNT`) and prices amortized setup, billet material (`al6061`, `steel304`, `brass360`), linear cut perimeter, and hole pierces.
4. Writes `<part>.step` (`exportStep(..., { schema: 'AP242' })`) and `<part>-4view.svg` (`projectFourViews` + `renderSvg`).

---

### Starter 3 — AI Code-to-STEP Agent Loop

Give an LLM coding agent a deterministic, millisecond-latency TypeScript CAD sandbox that evaluates JSX geometry, catches engineering violations before export, and self-repairs into valid STEP + 4-view SVG.

- **Source directory**: [`starters/ai-code-to-step-loop/`](https://github.com/barocss/cad-docs/tree/main/starters/ai-code-to-step-loop)
- **Agent verification loop**: [`agent-loop.ts`](https://github.com/barocss/cad-docs/blob/main/starters/ai-code-to-step-loop/agent-loop.ts)
- **CLI runner**: [`cli.mjs`](https://github.com/barocss/cad-docs/blob/main/starters/ai-code-to-step-loop/cli.mjs)
- **Manifest & guide**: [`package.json`](https://github.com/barocss/cad-docs/blob/main/starters/ai-code-to-step-loop/package.json) · [`README.md`](https://github.com/barocss/cad-docs/blob/main/starters/ai-code-to-step-loop/README.md)

**Run the CLI:**

```bash
cd starters/ai-code-to-step-loop
npm install
node cli.mjs --out ./agent-out
```

**How `runAiCadAgentLoop` works:**
1. Evaluates a declarative JSX element tree (`@barocss/cad-react/dsl`) headlessly via `evaluateCadElement`.
2. Validates `checkBrep(solid.brep, { strict: true })`, minimum radial wall thickness (`spec.minWallMm`), and mass budget (`spec.maxMassGrams` via `massPropertiesOf`).
3. When a rule fails — as demonstrated in `defaultCandidateGenerator`, where Attempt 1 picks an oversized center bore — returns structured actionable feedback (for example, `Minimum radial wall violation: ...`) so the agent repairs its parameters on Attempt 2.
4. Once all gates pass, emits `ai-verified-bracket.step` (`exportStep`) and `ai-verified-bracket-4view.svg` (`projectFourViews` + `renderSvg`) for automated VLM or human inspection.

## 4. Complete `v0.1.0` MIT SDK Inventory (11 Packages)

| Package | Role | Docs |
| --- | --- | --- |
| `@barocss/cad` | Pure-TS B-Rep & NURBS kernel, Booleans, fillets, STEP/IGES/STL/DXF I/O | [CAD Kernel](/packages/cad/) |
| `@barocss/cad-projection` | Headless 2D HLR vector SVG & CPU PNG technical drawing projection | [CAD Projection](/packages/cad-projection/) |
| `@barocss/cad-react` | Declarative JSX CAD DSL (`/dsl`) & `<CadViewport />` / `<CadDrawing />` (`/sdk`) | [CAD React](/packages/cad-react/) · [SDK](/packages/cad-react/sdk) |
| `@barocss/cad-interop` | Three.js, Babylon.js, Pixi3D adapters, GLB codecs, KiCad PCB & STEP healing | [CAD Interop](/packages/cad-interop/) |
| `@barocss/cad-frames` | Structural frames, weldments, standard section tables, gussets & cut lists | [Frames](/studio/frames) |
| `@barocss/cad-sheet` | Sheet-metal flanges/hems/jogs, K-factor flat DXF unfolding & nesting | [Sheet Metal](/how/sheet-metal) |
| `@barocss/cad-parts` | Gears, shafts, bearings, springs, cams, hardware & ISO 286 fits | [Mechanical Parts](/studio/modeling/mechanical-parts) |
| `@barocss/cad-cae` | FEA, thermal/CFD, 3/5-axis CAM, DFM, mold, tolerance & robotics solvers | [Simulate & Manufacturing](/studio/simulate) |
| `@barocss/physics` | Bounded fixed-step engineering physics checks | [Physics](/packages/physics/) |
| `@barocss/gpu` | WebGPU PBR renderer, MatCap shading, shadows & DFM passes | [GPU](/packages/gpu/) |
| `@barocss/viewer` | Framework-agnostic CAD review viewport, selection & snapshots | [Viewer](/packages/viewer/) |

## Next Steps

- Explore the [Object API Facade (`/packages/api`)](/packages/api) and [CAD Kernel Modeling API](/packages/cad/modeling).
- Review [B-rep, robustness and refusals](/packages/cad/robustness) and [Refusal codes](/reference/refusals).
- Ready to host docs or embeds yourself? See [Embedding & Self-Hosting](/guide/embedding).
