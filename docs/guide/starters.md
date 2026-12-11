---
title: SDK v0.2.0 Quickstart & Killer Starters
description: 1-line install for @barocss/cad@0.2.0 (13 MIT packages, zero WASM), vector PDF & layered 2D DXF exports, non-blocking /worker RPC, barocss-cad CLI/MCP, empirical benchmarks, and 3 Killer Starter Kits.
---

# SDK v0.2.0 Quickstart & Killer Starters

Ship deterministic 3D B-Rep modeling, exact 2D hidden-line drawings (**SVG, PNG, Vector PDF, and Layered 2D DXF**), and ISO 10303 STEP AP242 export in Node.js, browsers, and edge workers — in **100% pure TypeScript ESM with zero WebAssembly**.

All **13 MIT `@barocss/*` SDK packages** share lockstep version `0.2.0` ([`v0.2.0` Release](https://github.com/barocss/cad/releases/tag/v0.2.0) · [Changelog](https://github.com/barocss/cad-docs/blob/main/CHANGELOG.md) · [SDK Master Roadmap](/guide/roadmap)).

## 1. One-Line Install (`@barocss/cad@0.2.0`)

Install the core kernel, 2D HLR projection engine (with `/pdf` & `/dxf`), React/JSX DSL, `.bcad` document model, and CLI/MCP server directly or pin the `v0.2.0` GitHub Release tarballs:

::: code-group

```bash [npm / pnpm (v0.2.0)]
npm install @barocss/cad@0.2.0 @barocss/cad-projection@0.2.0 @barocss/cad-react@0.2.0 @barocss/cad-model@0.2.0 @barocss/cad-cli@0.2.0
```

```bash [GitHub Release Tarballs (v0.2.0)]
npm install \
  https://github.com/barocss/cad/releases/download/v0.2.0/barocss-cad-0.2.0.tgz \
  https://github.com/barocss/cad/releases/download/v0.2.0/barocss-cad-projection-0.2.0.tgz \
  https://github.com/barocss/cad/releases/download/v0.2.0/barocss-cad-react-0.2.0.tgz \
  https://github.com/barocss/cad/releases/download/v0.2.0/barocss-cad-model-0.2.0.tgz \
  https://github.com/barocss/cad/releases/download/v0.2.0/barocss-cad-cli-0.2.0.tgz
```

```json [pnpm.overrides (All 13 MIT Tarballs)]
{
  "pnpm": {
    "overrides": {
      "@barocss/cad": "https://github.com/barocss/cad/releases/download/v0.2.0/barocss-cad-0.2.0.tgz",
      "@barocss/cad-frames": "https://github.com/barocss/cad/releases/download/v0.2.0/barocss-cad-frames-0.2.0.tgz",
      "@barocss/cad-sheet": "https://github.com/barocss/cad/releases/download/v0.2.0/barocss-cad-sheet-0.2.0.tgz",
      "@barocss/cad-parts": "https://github.com/barocss/cad/releases/download/v0.2.0/barocss-cad-parts-0.2.0.tgz",
      "@barocss/cad-cae": "https://github.com/barocss/cad/releases/download/v0.2.0/barocss-cad-cae-0.2.0.tgz",
      "@barocss/cad-interop": "https://github.com/barocss/cad/releases/download/v0.2.0/barocss-cad-interop-0.2.0.tgz",
      "@barocss/cad-projection": "https://github.com/barocss/cad/releases/download/v0.2.0/barocss-cad-projection-0.2.0.tgz",
      "@barocss/physics": "https://github.com/barocss/cad/releases/download/v0.2.0/barocss-physics-0.2.0.tgz",
      "@barocss/gpu": "https://github.com/barocss/cad/releases/download/v0.2.0/barocss-gpu-0.2.0.tgz",
      "@barocss/viewer": "https://github.com/barocss/cad/releases/download/v0.2.0/barocss-viewer-0.2.0.tgz",
      "@barocss/cad-react": "https://github.com/barocss/cad/releases/download/v0.2.0/barocss-cad-react-0.2.0.tgz",
      "@barocss/cad-model": "https://github.com/barocss/cad/releases/download/v0.2.0/barocss-cad-model-0.2.0.tgz",
      "@barocss/cad-cli": "https://github.com/barocss/cad/releases/download/v0.2.0/barocss-cad-cli-0.2.0.tgz"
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

## 2. New in `v0.2.0` — PDF/DXF Sheets, Worker RPC & CLI/MCP

::: code-group

```ts [Vector PDF Sheet (@barocss/cad-projection/pdf)]
import { projectFourViews } from '@barocss/cad-projection';
import { renderPdf, renderPdfBytes } from '@barocss/cad-projection/pdf';

const drawing = projectFourViews([brep], { hidden: true });
const pdf = renderPdf(drawing, {
  sheet: 'A3',
  projectionAngle: 'third-angle',
  titleBlock: {
    title: 'Mounting Flange',
    partNumber: 'BR-020-A',
    material: 'Al 6061-T6',
    massGrams: mass.mass,
    organization: 'BaroCSS Robotics',
  },
});
// pdf.bytes is a deterministic PDF 1.4 Uint8Array (or call renderPdfBytes(drawing, ...))
```

```ts [Layered 2D DXF (@barocss/cad-projection/dxf)]
import { projectFourViews } from '@barocss/cad-projection';
import { exportDrawingDxf } from '@barocss/cad-projection/dxf';

const drawing = projectFourViews([brep], { hidden: true });
const dxf = exportDrawingDxf(drawing, {
  version: 'AC1015', // or 'AC1009' for DXF R12
  mode: 'sheet',     // or 'model' for 1:1 CNC/CAM profile export
  sheet: 'A3',
  titleBlock: { title: 'Mounting Flange', partNumber: 'BR-020-A' },
});
// dxf.text emits VISIBLE, HIDDEN, CENTER, DIM, SECTION_HATCH & BORDER layers
```

```ts [Non-Blocking Worker RPC (@barocss/cad/worker)]
import { createCadWorkerClient, createCadWorkerHandler } from '@barocss/cad/worker';

// Inside Web Worker / MessagePort / Node worker_threads:
// createCadWorkerHandler(self);

const client = createCadWorkerClient(worker, { defaultTimeoutMs: 10_000 });
const controller = new AbortController();

const snapshot = await client.evaluatePart(flange.doc, {
  signal: controller.signal,
  onProgress: p => console.log(p.phase, p.completed, p.total),
});
const step = await client.exportStep(outputOf(snapshot, flange.bodies()[0]).brep, {
  stepOptions: { name: 'QuickstartFlange', schema: 'AP242' },
});
```

```bash [CLI & Structured MCP (@barocss/cad-cli)]
# Register the official barocss-cad SKILL.md + MCP server for Claude Code & Codex
npx @barocss/cad-cli@0.2.0 init --client claude,codex

# Or launch the structured stdio JSON-RPC 2.0 MCP server directly
npx @barocss/cad-cli@0.2.0 mcp --structured --workspace ./parts
```

:::

## 3. Verified Kernel Benchmark Scorecard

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

## 4. Three Killer Starters (`starters/`)

Every starter lives in [`starters/`](https://github.com/barocss/cad-docs/tree/main/starters) using only the public MIT `@barocss/*` SDKs:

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

## 5. Complete `v0.2.0` MIT SDK Inventory (13 Packages)

| Package | Role | Docs |
| --- | --- | --- |
| `@barocss/cad` | Pure-TS B-Rep & NURBS kernel, Booleans, fillets, STEP/IGES/STL/DXF I/O, `/worker` RPC | [CAD Kernel](/packages/cad/) |
| `@barocss/cad-projection` | Headless 2D HLR SVG, PNG, `/pdf` vector sheets & `/dxf` layered 2D drawings | [CAD Projection](/packages/cad-projection/) |
| `@barocss/cad-react` | Declarative JSX CAD DSL (`/dsl`) & `<CadViewport />` / `<CadDrawing />` (`/sdk`) | [CAD React](/packages/cad-react/) · [SDK](/packages/cad-react/sdk) |
| `@barocss/cad-interop` | Three.js, Babylon.js, Pixi3D adapters, GLB codecs, KiCad PCB & STEP healing | [CAD Interop](/packages/cad-interop/) |
| `@barocss/cad-model` | Parametric `.bcad` document model, sketch constraints, assemblies, drawings & robotics | [CAD Model](/packages/cad-model/) |
| `@barocss/cad-cli` | Headless `barocss-cad` CLI & structured stdio JSON-RPC 2.0 MCP server | [CLI & MCP](/agent/cli) |
| `@barocss/cad-frames` | Structural frames, weldments, standard section tables, gussets & cut lists | [Frames](/studio/frames) |
| `@barocss/cad-sheet` | Sheet-metal flanges/hems/jogs, K-factor flat DXF unfolding & nesting | [Sheet Metal](/how/sheet-metal) |
| `@barocss/cad-parts` | Gears, shafts, bearings, springs, cams, hardware & ISO 286 fits | [Mechanical Parts](/studio/modeling/mechanical-parts) |
| `@barocss/cad-cae` | FEA, thermal/CFD, 3/5-axis CAM, DFM, mold, tolerance & robotics solvers | [Simulate & Manufacturing](/studio/simulate) |
| `@barocss/physics` | Bounded fixed-step engineering physics checks | [Physics](/packages/physics/) |
| `@barocss/gpu` | WebGPU PBR renderer, MatCap shading, shadows & DFM passes | [GPU](/packages/gpu/) |
| `@barocss/viewer` | Framework-agnostic CAD review viewport, selection & snapshots | [Viewer](/packages/viewer/) |

## Next Steps

- Track upcoming `v0.3.0` → `v1.0.0 GA` milestones on the [SDK Master Roadmap](/guide/roadmap).
- Explore the [Object API Facade (`/packages/api`)](/packages/api) and [CAD Kernel Modeling API](/packages/cad/modeling).
- Review [B-rep, robustness and refusals](/packages/cad/robustness) and [Refusal codes](/reference/refusals).
