---
title: SDK Quickstart & Killer Starters (v0.2.0 / v0.3.0-beta.2)
description: 1-line install for @barocss/cad (v0.2.0 stable + v0.3.0-beta.2 preview, 13 MIT packages, zero WASM), 6-Pillar SDK Showcase (Fluent Selector DSL, Assembly Solver, 1-Call 6-Process DFM & Quote, Production 2D Drawings, Three.js/R3F Bridge, 10k-Seed Edge Assurance), and 3 Killer Starter Kits.
---

# SDK Quickstart & Killer Starters

Ship deterministic 3D B-Rep modeling, parametric assemblies, 1-call manufacturing DFM quotes, production 2D engineering drawings (**SVG, PNG, Vector PDF, Layered DXF, Detail Views, BOM & Balloons, ISO 128 Hatch, and Curved Break Views**), and ISO 10303 STEP AP242 export in Node.js, browsers, and Cloudflare Workers — in **100% pure TypeScript ESM with zero WebAssembly**.

All **13 MIT `@barocss/*` SDK packages** share lockstep versioning:
- **Stable**: [`v0.2.0`](https://github.com/barocss/cad/releases/tag/v0.2.0)
- **Latest Preview**: [`v0.3.0-beta.2`](https://github.com/barocss/cad/releases/tag/v0.3.0-beta.2) (complete **6-Pillar SDK Master Queue** + Wave 9 Smooth Overflow, Layer 2 Direct Manipulation & Instant3D, Selective 2D/3D Edge Extrude, Pipe Manifold Shell, `<2 ms` Ellipse Shell, and 30-tool MCP)

See [Changelog](https://github.com/barocss/cad-docs/blob/main/CHANGELOG.md) and [SDK Master Roadmap](/guide/roadmap).

## 1. One-Line Install (`v0.2.0` Stable / `v0.3.0-beta.2` Preview)

Install directly from GitHub Release tarballs or pin all 13 MIT packages via `pnpm.overrides`:

::: code-group

```bash [v0.2.0 Stable (GitHub Tarballs)]
npm install \
  https://github.com/barocss/cad/releases/download/v0.2.0/barocss-cad-0.2.0.tgz \
  https://github.com/barocss/cad/releases/download/v0.2.0/barocss-cad-projection-0.2.0.tgz \
  https://github.com/barocss/cad/releases/download/v0.2.0/barocss-cad-react-0.2.0.tgz \
  https://github.com/barocss/cad/releases/download/v0.2.0/barocss-cad-model-0.2.0.tgz \
  https://github.com/barocss/cad/releases/download/v0.2.0/barocss-cad-cli-0.2.0.tgz
```

```bash [v0.3.0-beta.2 Preview (GitHub Tarballs)]
npm install \
  https://github.com/barocss/cad/releases/download/v0.3.0-beta.2/barocss-cad-0.3.0-beta.2.tgz \
  https://github.com/barocss/cad/releases/download/v0.3.0-beta.2/barocss-cad-cae-0.3.0-beta.2.tgz \
  https://github.com/barocss/cad/releases/download/v0.3.0-beta.2/barocss-cad-interop-0.3.0-beta.2.tgz \
  https://github.com/barocss/cad/releases/download/v0.3.0-beta.2/barocss-cad-projection-0.3.0-beta.2.tgz \
  https://github.com/barocss/cad/releases/download/v0.3.0-beta.2/barocss-cad-react-0.3.0-beta.2.tgz \
  https://github.com/barocss/cad/releases/download/v0.3.0-beta.2/barocss-cad-model-0.3.0-beta.2.tgz \
  https://github.com/barocss/cad/releases/download/v0.3.0-beta.2/barocss-cad-cli-0.3.0-beta.2.tgz
```

```json [pnpm.overrides (All 13 MIT Tarballs — v0.3.0-beta.2)]
{
  "pnpm": {
    "overrides": {
      "@barocss/cad": "https://github.com/barocss/cad/releases/download/v0.3.0-beta.2/barocss-cad-0.3.0-beta.2.tgz",
      "@barocss/cad-frames": "https://github.com/barocss/cad/releases/download/v0.3.0-beta.2/barocss-cad-frames-0.3.0-beta.2.tgz",
      "@barocss/cad-sheet": "https://github.com/barocss/cad/releases/download/v0.3.0-beta.2/barocss-cad-sheet-0.3.0-beta.2.tgz",
      "@barocss/cad-parts": "https://github.com/barocss/cad/releases/download/v0.3.0-beta.2/barocss-cad-parts-0.3.0-beta.2.tgz",
      "@barocss/cad-cae": "https://github.com/barocss/cad/releases/download/v0.3.0-beta.2/barocss-cad-cae-0.3.0-beta.2.tgz",
      "@barocss/cad-interop": "https://github.com/barocss/cad/releases/download/v0.3.0-beta.2/barocss-cad-interop-0.3.0-beta.2.tgz",
      "@barocss/cad-projection": "https://github.com/barocss/cad/releases/download/v0.3.0-beta.2/barocss-cad-projection-0.3.0-beta.2.tgz",
      "@barocss/physics": "https://github.com/barocss/cad/releases/download/v0.3.0-beta.2/barocss-physics-0.3.0-beta.2.tgz",
      "@barocss/gpu": "https://github.com/barocss/cad/releases/download/v0.3.0-beta.2/barocss-gpu-0.3.0-beta.2.tgz",
      "@barocss/viewer": "https://github.com/barocss/cad/releases/download/v0.3.0-beta.2/barocss-viewer-0.3.0-beta.2.tgz",
      "@barocss/cad-react": "https://github.com/barocss/cad/releases/download/v0.3.0-beta.2/barocss-cad-react-0.3.0-beta.2.tgz",
      "@barocss/cad-model": "https://github.com/barocss/cad/releases/download/v0.3.0-beta.2/barocss-cad-model-0.3.0-beta.2.tgz",
      "@barocss/cad-cli": "https://github.com/barocss/cad/releases/download/v0.3.0-beta.2/barocss-cad-cli-0.3.0-beta.2.tgz"
    }
  }
}
```

:::

## 2. 6-Pillar SDK Master Queue Showcase (`v0.3.0-beta.2`)

### Pillar 1 — Fluent Topology Selector DSL (`@barocss/cad/api`)

Query B-Rep topology declaratively by geometric role, dihedral convexity, shared faces, and tangent continuity — zero brittle numeric indices:

```ts
import { param, part } from '@barocss/cad/api';

const housing = part('PrecisionHousing')
  .parameter('width', 90)
  .parameter('depth', 64)
  .parameter('thickness', 12)
  .box({ w: param('width'), d: param('depth'), h: param('thickness') })
  .hole(b => b.faces().top(), { x: 45, y: 32, d: 24 })
  .fillet(b => b.edges().convex().along('z'), { radius: 6, overflow: 'auto' })
  .chamfer(b => b.edges().sharedBy(b.faces().top(), b.faces().bores()).tangentChain(), {
    distance: 1.5,
    overflow: 'auto',
  })
  .fillet(b => b.edges().concave(), { radius: 2 });
```

### Pillar 2 — Parametric Assembly Constraint Solver (`@barocss/cad/assembly`)

Build hierarchical multi-body assemblies with all 6 mechanical mate types (`rigid`, `coincident`, `concentric`, `distance`, `revolute`, `slider`), exact interference checks, BOM rollups, exploded views, and STEP AP242 export:

```ts
import {
  checkAssemblyInterference,
  computeExplodedTransforms,
  createAssembly,
  exportSolvedAssemblyStep,
  generateAssemblyBom,
  solveAssembly,
} from '@barocss/cad/assembly';

const asm = createAssembly('MotorMountAssembly')
  .addPart('plate', plateBrep, { fixed: true, partNumber: 'MM-100', material: 'Al 6061-T6', density: 2.7 })
  .addPart('shaft', shaftBrep, { partNumber: 'MM-200', material: '304 Stainless', density: 8.0 })
  .addMate({
    id: 'm1',
    kind: 'coincident',
    targetA: { part: 'plate', side: 'top' },
    targetB: { part: 'shaft', side: 'bottom' },
  })
  .addMate({
    id: 'm2',
    kind: 'concentric',
    targetA: { part: 'plate', face: 'h1.side0' },
    targetB: { part: 'shaft', face: 's1.side0' },
  });

const solved = solveAssembly(asm);
const interference = checkAssemblyInterference(solved);
const bom = generateAssemblyBom(solved, { mode: 'per-parent' });
const exploded = computeExplodedTransforms(solved, { factor: 1.8 });
const ap242Step = exportSolvedAssemblyStep(solved, { schema: 'AP242' });
```

### Pillar 3 — 1-Call Manufacturing DFM & Quote (`@barocss/cad-cae/dfm`)

Run deterministic B-Rep + analytic-surface + ray-cast wall-thickness DFM across **6 manufacturing processes** (`cnc-3axis`, `cnc-5axis`, `injection-mold`, `sheet-metal`, `fdm-3dp`, `sla-3dp`) with itemized **`1 / 10 / 100`** pricing tiers:

```ts
import { analyzeDfm } from '@barocss/cad-cae/dfm';

const report = analyzeDfm(housing, {
  process: 'cnc-3axis', // 'cnc-3axis' | 'cnc-5axis' | 'injection-mold' | 'sheet-metal' | 'fdm-3dp' | 'sla-3dp'
  material: 'al6061',
  quantity: 10,
  minWallMm: 1.5,
  minToolRadiusMm: 1.5,
});

// report.score, report.findings[], report.metrics, report.quote.tiers (qty 1 / 10 / 100)
console.log(report.score, report.quote.unitPriceUsd, report.quote.tiers);
```

### Pillar 4 — Production 2D Engineering Drawings (`@barocss/cad-projection`)

Generate publication-grade multi-view sheets across **SVG (`renderDrawingSheetSvg`), Vector PDF 1.4 (`renderPdf`), and Layered 2D DXF (`exportDrawingDxf`)** with magnified Detail Views, `#30863` BOM tables + non-overlapping circular Balloons, ISO 128 Section Hatching, curved Break Views, configurable `dimensionTextHeightMm`, and flexible `parseDrawingScale`:

```ts
import {
  createDetailView,
  generateSectionHatchSegments,
  layoutDrawingBalloons,
  parseDrawingScale,
  projectFourViews,
  renderDrawingSheetSvg,
} from '@barocss/cad-projection';
import { applyBreakViewToDocument } from '@barocss/cad-projection/break-view';
import { renderPdf } from '@barocss/cad-projection/pdf';
import { exportDrawingDxf } from '@barocss/cad-projection/dxf';

const drawing = projectFourViews([brep], { hidden: true });
const detail = createDetailView(drawing.views[0], {
  label: 'A',
  scale: parseDrawingScale('2:1'),
  region: { kind: 'circle', center: [45, 32], radius: 14 },
});
const broken = applyBreakViewToDocument(drawing, 'front', {
  orientation: 'vertical',
  start: 60,
  end: 220,
  gap: 10,
  style: 'curved',
});

const sheetOptions = {
  sheet: 'A3' as const,
  scale: parseDrawingScale('1:2'),
  projectionAngle: 'third-angle' as const,
  dimensionTextHeightMm: 3.5,
  details: [{ parentViewId: 'front', detail }],
  bom: [{ item: 1, partNumber: 'MM-100', description: 'Mounting Plate', material: 'Al 6061', quantity: 1 }],
  balloons: [{ item: 1, viewId: 'front', anchor: [45, 32] as const }],
  titleBlock: { title: 'Mounting Flange', partNumber: 'MM-100', material: 'Al 6061-T6' },
};

const sheetSvg = renderDrawingSheetSvg(broken, sheetOptions);
const pdf = renderPdf(broken, sheetOptions);
const dxf = exportDrawingDxf(broken, { ...sheetOptions, version: 'AC1015', mode: 'sheet' });
```

### Pillar 5 — Three.js & React Three Fiber Zero-Boilerplate Bridge (`@barocss/cad-interop/three`)

Render exact B-Rep solids with crisp CAD boundary `LineSegments` (never noisy triangle wireframes), O(log N) B-Rep face picking, leak-free parametric updates, and zero hard `three` / `react` runtime dependencies:

::: code-group

```ts [Three.js (buildThreeCadGroup / updateThreeCadGroup / resolveThreeFaceHit)]
import * as THREE from 'three';
import {
  buildThreeCadGroup,
  disposeThreeCadGroup,
  highlightThreeFace,
  resolveThreeFaceHit,
  updateThreeCadGroup,
} from '@barocss/cad-interop/three';

const group = buildThreeCadGroup(THREE, housing, { upAxis: 'y', scale: 0.001 });
scene.add(group);

// In-place leak-free update on slider drag (disposes old BufferGeometries, preserves highlights)
updateThreeCadGroup(THREE, group, resizedHousing, { upAxis: 'y', scale: 0.001 });

// O(log F) exact B-Rep face pick & zero-allocation hover highlight
const hit = resolveThreeFaceHit(raycaster.intersectObject(group, true)[0], group);
highlightThreeFace(group, hit?.faceName ?? null);

// Idempotent GPU cleanup on unmount
disposeThreeCadGroup(group);
```

```tsx [React Three Fiber (createR3fCadBinding)]
import { createR3fCadBinding } from '@barocss/cad-interop/three';

const binding = createR3fCadBinding(housing, { upAxis: 'y', scale: 0.001 });
const handlers = binding.createFacePointerHandlers({
  onHover: pick => setHoveredFace(pick?.faceName ?? null),
  onSelect: pick => setSelectedFace(pick?.faceName ?? null),
});
// Attach binding.applySolidGeometry(geo) / binding.applyEdgeGeometry(edgeGeo) and spread {...handlers} on <mesh>
```

:::

### Pillar 6 — Enterprise Assurance (10,000-Seed Fuzzer & Edge/Worker Sandbox)

- **`10,000`-Seed Deterministic Kernel Fuzzer (`#3419`)**: Exercises randomized B-Rep modeling, Booleans, fillets, shells, and STEP roundtrips with **zero uncaught exceptions** (typed [refusal codes](/reference/refusals) only).
- **`12/12` Cloudflare Workers / Edge Runtime Guard (`#3419`)**: Automated `workerd`-compatible V8 isolate verification across all 12 browser/edge SDKs enforcing zero `node:*` runtime imports, plus non-blocking `@barocss/cad/worker` RPC with `AbortSignal` cancellation.

## 3. Direct Manipulation, Edge Extrude, Worker RPC & 30-Tool MCP

::: code-group

```ts [Layer 2 Direct Manipulation & Instant3D (@barocss/cad-model/engine)]
import {
  applyInstant3dEdit,
  directMoveEdge,
  directMoveFace,
  directResizeCylinder,
  resolveEntityProvenance,
} from '@barocss/cad-model/engine';

// 1. Inspect provenance of any 3D face/edge and mutate its upstream feature IN PLACE
const prov = resolveEntityProvenance(doc, { face: 'n1.top' });
const { doc: docInPlace } = applyInstant3dEdit(doc, prov.parameters[0], { delta: 4 });

// 2. Commit undoable direct edits: edge fillet/chamfer/slide/tilt, face push-pull, hole resize
const { doc: doc1 } = directMoveEdge(docInPlace, {
  edge: 'n1.side0|n1.top',
  mode: 'fillet',
  radius: 3,
  propagation: 'tangent-chain',
  autoReblend: true,
});
const { doc: doc2 } = directMoveFace(doc1, { faces: ['n1.side1'], distance: 5 });
const { doc: doc3 } = directResizeCylinder(doc2, { faces: ['n2.side0'], radius: 8 });
```

```ts [Selective 2D Sketch & Direct 3D Edge surface-extrude]
// Selective 2D sketch edge extrusion (extrude only chosen edges by edgeIndices)
const partialWallNode = {
  kind: 'surface-extrude' as const,
  version: 1 as const,
  sketch: 0,
  edgeIndices: [0, 1],
  distance: 18,
};

// Direct 3D body-edge surface extrusion (no intermediate sketch required)
const directEdgeSheetNode = {
  kind: 'surface-extrude' as const,
  version: 1 as const,
  parent: { node: 1, side: 'solid' as const },
  edges: ['n1.side0|n1.top'],
  directionAxis: [0, 0, 1] as [number, number, number],
  distance: 15,
};
```

```ts [Non-Blocking Worker RPC (@barocss/cad/worker)]
import { createCadWorkerClient, createCadWorkerHandler } from '@barocss/cad/worker';

// Inside Web Worker / MessagePort / Node worker_threads:
// createCadWorkerHandler(self);

const client = createCadWorkerClient(worker, { defaultTimeoutMs: 10_000 });
const controller = new AbortController();

const snapshot = await client.evaluatePart(housing.doc, {
  signal: controller.signal,
  onProgress: p => console.log(p.phase, p.completed, p.total),
});
const step = await client.exportStep(outputOf(snapshot, housing.bodies()[0]).brep, {
  stepOptions: { name: 'PrecisionHousing', schema: 'AP242' },
});
```

```bash [CLI & 30-Tool Structured MCP (@barocss/cad-cli)]
# Register the official barocss-cad SKILL.md + MCP server for Claude Code & Codex
npx @barocss/cad-cli@0.3.0-beta.2 init --client claude,codex

# Launch the 30-tool structured stdio JSON-RPC 2.0 MCP server (incl. export_drawing + --step-log)
npx @barocss/cad-cli@0.3.0-beta.2 mcp --structured --workspace ./parts --step-log ./cad-audit.jsonl
```

:::

## 4. Verified Kernel Benchmark Scorecard

Measured on Apple M3 Max (Node.js v22.19.0) and recorded in [`BENCHMARKS.md`](https://github.com/barocss/cad-docs/blob/main/BENCHMARKS.md) — **zero WASM payload**, **3,446 KB** unpacked `@barocss/cad` tarball, **sub-50 ms** cold start:

| Benchmark / Oracle Gate | Target | Verified Measurement | Strict `checkBrep` |
| --- | --- | --- | :---: |
| **100-face Analytic Boolean Union** (`boolean-100face-pair`) | ≤ 100 ms | **27.8 ms** (214 faces; `5.3×` batch/BVH speedup) | PASS |
| **2,000-hole Patterned Plate** (`patterned-plate-holes-2000`) | ≤ 10000 ms, ≤ 1024 MB | **489.1 ms**, 214 MB heap (4,006 faces) | PASS |
| **12-edge Box Fillet + 8 Setbacks** (`box-fillet-12-edges`) | ≤ 300 ms | **272.5 ms cold / 161.0 ms warmed** (`5.8×` vs. 935.5 ms) | PASS |
| **192-Arc Dense Ellipse Shell** | `< 2 ms` | **`< 2 ms`** (compact open-Bézier walls; `0` hangs) | PASS |
| **Boolean-Chain Scaling Slope** (12 / 24 / 48 bosses) | slope ≤ 1.2 | **1.14** (61.8 / 118.6 / 301.1 ms) | PASS |
| **Curved-Boolean Analytical Oracles** (`rb4-oracle` + corpus sweep) | 100% pass | **94 / 94 PASS** (max rel. vol. err `2.65e-8`) | PASS |
| **STEP AP214 Roundtrip Verification** (7 corpus solids) | Exact volume | **7 / 7 PASS** (max rel. vol. drift `2.68e-16`) | PASS |
| **Enterprise Fuzz & Edge Sandbox** (`v0.3.0-beta.2`) | 0 crashes | **`10,000`-seed fuzzer + `12/12` Edge/Worker VM PASS** | PASS |
| **DXF Parse → 3D B-Rep Extrude** (`dxf-import-extrude`, 6 holes) | — | **13.5 ms** (20 faces) | PASS |
| **Curved 2D HLR Projection** (`hidden-lines-tee60`) | — | **42.8 ms** (21 faces) | PASS |

## 5. Three Killer Starters (`starters/`)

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

## 6. Complete MIT SDK Inventory (13 Packages — `v0.2.0` / `v0.3.0-beta.2`)

| Package | Role | Docs |
| --- | --- | --- |
| `@barocss/cad` | Pure-TS B-Rep & NURBS kernel, Fluent Selector DSL (`/api`), Assembly Solver (`/assembly`), Smooth Overflow, Pipe Manifold Shell, STEP AP242 PMI, `/plugin` SPI, `/worker` RPC | [CAD Kernel](/packages/cad/) |
| `@barocss/cad-projection` | Production 2D HLR drawings: SVG (`renderDrawingSheetSvg`), PNG, `/pdf`, `/dxf`, `/break-view`, Detail Views, BOM & Balloons, ISO 128 Hatch & GD&T | [CAD Projection](/packages/cad-projection/) |
| `@barocss/cad-react` | SSR-safe JSX CAD DSL (`/dsl`), `useCadExport`, `<DrawingSheet breakView />`, `<CadViewport />` & `<CadDrawing />` (`/sdk`) | [CAD React](/packages/cad-react/) · [SDK](/packages/cad-react/sdk) |
| `@barocss/cad-interop` | Zero-boilerplate Three.js & R3F Bridge (`/three`), Babylon.js, Pixi3D adapters, GLB codecs, KiCad PCB & STEP healing | [CAD Interop](/packages/cad-interop/) |
| `@barocss/cad-model` | Parametric `.bcad` document model, Layer 2 Direct Manipulation & Instant3D, Selective Edge Extrude, assemblies & robotics | [CAD Model](/packages/cad-model/) |
| `@barocss/cad-cli` | Headless `barocss-cad` CLI & **30-tool** structured stdio JSON-RPC 2.0 MCP server (`export_drawing`, `--step-log`, Direct Manipulation, CAE, skills) | [CLI & MCP](/agent/cli) |
| `@barocss/cad-frames` | Structural frames, weldments, 56 EN/AISC section tables, gussets & CSV/JSON cut lists | [Frames](/studio/frames) |
| `@barocss/cad-sheet` | Sheet-metal flanges/hems/jogs, per-bend inner radius recognition, K-factor flat DXF unfolding & nesting | [Sheet Metal](/how/sheet-metal) |
| `@barocss/cad-parts` | Anchored standard gears, shafts, bearings, springs, cams, hardware & ISO 286 fits | [Mechanical Parts](/studio/modeling/mechanical-parts) |
| `@barocss/cad-cae` | 1-call 6-process `analyzeDfm` & Quote (`/dfm`), External FEA/CFD solver bridge SPI, modal/buckling FEA, midsurface L/T/X joints, Pareto DoE, CAM & tolerance | [Simulate & Manufacturing](/studio/simulate) |
| `@barocss/physics` | Bounded fixed-step engineering physics checks (41+ analytical oracles) | [Physics](/packages/physics/) |
| `@barocss/gpu` | WebGPU PBR renderer, MatCap shading, shadows, matrix-free FEA PCG & DFM passes | [GPU](/packages/gpu/) |
| `@barocss/viewer` | Framework-agnostic CAD review viewport with WebGL2/2D/SVG fallback, selection & snapshots | [Viewer](/packages/viewer/) |

## Next Steps

- Track `v0.3.0-beta.2` → `v1.0.0 GA` milestones on the [SDK Master Roadmap](/guide/roadmap).
- Connect Claude Code, Codex, or Cursor to all 30 MCP tools in [Claude Code, Codex & Live Studio MCP](/guide/claude-codex-mcp).
- Explore the [Object API Facade (`/packages/api`)](/packages/api) and [Refusal codes](/reference/refusals).
