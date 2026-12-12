---
title: Build & Publish a CAD Plugin in 5 Minutes
description: "Author pure-TypeScript @barocss/cad/plugin v2 features, external part/profile/sheet-bend catalogs, and DFM packs, then publish to cad-plugins.barocss.com for 1-click BaroCSS Studio install."
---

# Build & Publish a CAD Plugin in 5 Minutes

`@barocss/cad/plugin` v2 (introduced in **`v0.3.1`**) lets you extend the pure-TypeScript B-Rep kernel, **BaroCSS CAD Studio** (`https://cad.barocss.com/`), and **MCP AI Agents** with a single declarative TypeScript module — zero WASM, zero `node:*` dependencies, and automatic Studio UI + MCP tool schema generation.

Browse live verified extensions at **[https://cad-plugins.barocss.com/](https://cad-plugins.barocss.com/)** (`https://cad-plugins.barocss.com/registry.json`).

## 1. Define a Plugin with `defineCadPlugin()`

A `@barocss/cad/plugin` v2 module declares:
- **`manifest`**: `spiVersion: 2`, unique `id`, SemVer `version`, `sdkRange`, OSI `license`, and least-privilege `permissions`
- **`operations`**: custom `evaluateCadPart` feature handlers with declarative **`params`**, Studio **`ui`** metadata, optional 3D viewport **`gizmo`** handles, and zero-glue **`mcp`** tool specs
- **Optional external catalogs**: `partCatalogs`, `profileCatalogs`, `sheetBendTables`, and `dfmRulePacks`

```ts
import { evaluateCadPart, outputOf, type Brep } from '@barocss/cad';
import {
  defineCadPlugin,
  type CadPluginManifest,
  type DefinedCadPlugin,
  type PartOperationContext,
  type PluginParamsRecord,
} from '@barocss/cad/plugin';

const MANIFEST: CadPluginManifest = Object.freeze({
  spiVersion: 2 as const,
  id: 'acme-mounting-boss',
  name: 'ACME Mounting Boss',
  version: '1.0.0',
  sdkRange: '^0.3.1',
  description: 'Parametric cylindrical boss with centered through-bore.',
  author: 'ACME Hardware',
  license: 'MIT',
  permissions: Object.freeze(['brep:read', 'brep:write'] as const),
});

const PARAMS: PluginParamsRecord = Object.freeze({
  outerDiameterMm: Object.freeze({
    kind: 'length' as const,
    label: 'Outer Diameter',
    defaultMm: 24,
    minMm: 6,
    maxMm: 120,
    stepMm: 1,
    gizmo: Object.freeze({ kind: 'radial' as const, axis: 'z' as const, anchor: 'origin' as const }),
  }),
  heightMm: Object.freeze({
    kind: 'length' as const,
    label: 'Boss Height',
    defaultMm: 18,
    minMm: 2,
    maxMm: 100,
    stepMm: 1,
    gizmo: Object.freeze({ kind: 'linear' as const, axis: 'z' as const, anchor: 'origin' as const }),
  }),
  boreDiameterMm: Object.freeze({
    kind: 'length' as const,
    label: 'Bore Diameter',
    defaultMm: 8,
    minMm: 0,
    maxMm: 80,
    stepMm: 0.5,
  }),
  chamferTop: Object.freeze({
    kind: 'boolean' as const,
    label: 'Chamfer Top Edge',
    default: true,
  }),
});

export function buildBossBrep(outerDiameterMm: number, heightMm: number, boreDiameterMm: number): Brep {
  const snap = evaluateCadPart({
    format: 'barocss-cad-part',
    version: 1,
    units: 'mm',
    parameters: {},
    features: [
      { id: 'sk', kind: 'sketch', profile: 'circle', radius: outerDiameterMm / 2 },
      { id: 'body', kind: 'extrude', sketch: 'sk', height: heightMm },
      ...(boreDiameterMm > 0 && boreDiameterMm < outerDiameterMm - 2
        ? [{ id: 'bore', kind: 'hole' as const, target: 'body', center: [0, 0] as [number, number], radius: boreDiameterMm / 2 }]
        : []),
    ],
  });
  return outputOf(snap, boreDiameterMm > 0 && boreDiameterMm < outerDiameterMm - 2 ? 'bore' : 'body').brep;
}

export const acmeBossPlugin: DefinedCadPlugin = defineCadPlugin({
  manifest: MANIFEST,
  operations: Object.freeze([
    Object.freeze({
      kind: 'acme-mounting-boss',
      domain: 'parts',
      hostUi: true,
      params: PARAMS,
      ui: Object.freeze({
        label: 'Mounting Boss',
        ribbonTab: 'Design',
        ribbonGroup: 'Custom Features',
        category: 'Features',
      }),
      mcp: Object.freeze({
        toolName: 'acme_boss_create',
        description: 'Create a parametric cylindrical mounting boss with optional center bore.',
        readOnly: false,
        idempotent: true,
      }),
      handler: (feature: Readonly<Record<string, unknown>>, ctx: PartOperationContext) => {
        const outerDiameterMm = ctx.dim(Number(feature.outerDiameterMm ?? 24), 'outerDiameterMm', true);
        const heightMm = ctx.dim(Number(feature.heightMm ?? 18), 'heightMm', true);
        const boreDiameterMm = Number(feature.boreDiameterMm ?? 8);
        return () => ({ kind: 'solid' as const, brep: buildBossBrep(outerDiameterMm, heightMm, boreDiameterMm) });
      },
    }),
  ]),
});

/** Required for automated marketplace 3D preview & strict B-Rep audit. */
export function createPreviewBrep(): Brep {
  return buildBossBrep(24, 18, 8);
}

export default acmeBossPlugin;
```

Calling `const dispose = acmeBossPlugin.register()` atomically registers the plugin in `CadPluginRegistry` and `PartOperationRegistry` (with automatic rollback on partial failure). Calling `acmeBossPlugin.toMcpToolSchemas()` emits JSON Schema 2020-12 tool descriptors directly consumable by MCP hosts.

## 2. Declarative Parameter Schema (8 Kinds + Gizmos)

Every `params` field maps directly to Studio Inspector inputs, 3D viewport gizmos, and MCP JSON Schema properties:

| `kind` | Key Options | Studio Auto UI | JSON Schema Type |
| --- | --- | --- | --- |
| `length` | `defaultMm`, `minMm`, `maxMm`, `stepMm`, `gizmo` | Unit-aware numeric input / slider + optional 3D handle | `number` |
| `angle` | `defaultDeg`, `minDeg`, `maxDeg`, `stepDeg`, `gizmo` | Degree input + optional angular gizmo | `number` |
| `integer` | `default`, `min`, `max`, `step`, `gizmo` | Integer stepper | `integer` |
| `number` | `default`, `min`, `max`, `step`, `unit`, `gizmo` | Float numeric input | `number` |
| `boolean` | `default` | Checkbox / toggle | `boolean` |
| `enum` | `options`, `default` | Dropdown select | `string` (`enum`) |
| `string` | `default`, `minLength`, `maxLength`, `pattern` | Text input | `string` |
| `selection` | `entity` (`face` \| `edge` \| `body` \| `vertex` \| `sketch`), `minCount`, `maxCount` | Interactive 3D entity picker | `array` of IDs |

Optional **`gizmo`** handles (`linear` | `radial` | `angular` | `offset`) bind directly to an axis (`x` | `y` | `z` | `normal` | `tangent`) and anchor (`origin` | `selection-centroid` | `selection-midpoint`).

## 3. External Catalog Provider & DFM Rule Pack SPI

Keep core SDK bundles small while plugging in vendor libraries, factory tooling tables, or compliance checks:

| Provider Interface | Registry Helpers | Example Use Case |
| --- | --- | --- |
| `PartCatalogProvider` | `registerPartCatalogProvider` / `getPartCatalogProvider` | ISO/DIN fasteners, McMaster-Carr, MISUMI, company ERP SKUs |
| `ProfileCatalogProvider` | `registerProfileCatalogProvider` / `getProfileCatalogProvider` | 80/20 metric T-slot extrusions (2020/3030/4040), JIS/KS structural steel |
| `SheetBendTableProvider` | `registerSheetBendTableProvider` / `getSheetBendTableProvider` | Factory press-brake air-bending K-factor & bend deduction tables (SPCC, SUS304, AL5052) |
| `DfmRulePack` | `registerDfmRulePack` / `listDfmRulePacks` | 3/5-axis CNC aerospace guidelines, injection-mold draft & wall checks |

Attach them directly inside `defineCadPlugin({ manifest, profileCatalogs, sheetBendTables, partCatalogs, dfmRulePacks })` so `plugin.register()` and its disposer manage their full lifecycle atomically.

```ts
import { defineCadPlugin, type SheetBendTableProvider } from '@barocss/cad/plugin';

const KR_BEND_TABLE: SheetBendTableProvider = Object.freeze({
  id: 'sheet-bend-tables-kr',
  name: 'KR/KS Sheet Metal Bend Tables',
  version: '1.0.0',
  materials: Object.freeze(['SPCC', 'SUS304', 'AL5052']),
  lookupBendAllowance({ material, thicknessMm, innerRadiusMm, bendAngleDeg }) {
    const kFactor = material === 'SUS304' ? 0.46 : material === 'AL5052' ? 0.38 : 0.42;
    const rad = (bendAngleDeg * Math.PI) / 180;
    const bendAllowanceMm = rad * (innerRadiusMm + kFactor * thicknessMm);
    const ossb = (innerRadiusMm + thicknessMm) * Math.tan(rad / 2);
    return { kFactor, bendAllowanceMm, bendDeductionMm: 2 * ossb - bendAllowanceMm };
  },
});

export default defineCadPlugin({
  manifest: Object.freeze({
    spiVersion: 2 as const,
    id: 'sheet-bend-tables-kr',
    name: 'KR/KS Sheet Metal Bend Tables',
    version: '1.0.0',
    sdkRange: '^0.3.1',
    license: 'MIT',
    permissions: Object.freeze(['brep:read', 'catalog:read'] as const),
  }),
  sheetBendTables: Object.freeze([KR_BEND_TABLE]),
});
```

## 4. Publish to `barocss/cad-plugins` & 1-Click Studio Install

The official hybrid registry at **[https://github.com/barocss/cad-plugins](https://github.com/barocss/cad-plugins)** accepts two submission formats via Pull Request:

1. **In-Repo Plugin (`plugins/<id>/`)**: Commit `barocss-plugin.json` + `index.ts`. CI bundles a self-contained ESM module (`<= 250 KB`, `@barocss/*` externalized), computes its **`sha384-...` Subresource Integrity** hash, executes it headlessly against `@barocss/cad`, renders isometric SVG/PNG 3D previews via `@barocss/cad-projection`, and hosts it at `https://cad-plugins.barocss.com/bundles/<id>.mjs`.
2. **External Manifest (`registry/<your-org>.json`)**: Register an external GitHub Release or npm package with exact `https://` URLs and a matching `sha384-...` SRI hash. (`verified: true` is maintainer-only and protected by `.github/CODEOWNERS`.)

### Security Sandbox & CI Audit Rules

Every Pull Request runs fork-safe `verify-plugin-pr.yml` (`permissions: contents: read`) and publishes a **Plugin Security & B-Rep Audit Summary** in `$GITHUB_STEP_SUMMARY`:

- **Approved OSI Licenses**: `MIT`, `Apache-2.0`, `BSD-2-Clause`, `BSD-3-Clause`, or `ISC`.
- **Browser / Worker Sandbox**: Zero `window`, `document`, `localStorage`, `sessionStorage`, `eval()`, `new Function()`, or `node:*` imports in both source and bundled ESM output.
- **Explicit Network Allowlist**: `fetch()` is rejected unless `permissions` declares an exact HTTPS domain (`catalog:fetch:https://api.example.com/...`) — wildcards (`*`), `http://`, `localhost`, and raw IP hosts are rejected.
- **Strict B-Rep & Cleanup Proof**: `createPreviewBrep()` must pass `checkBrep(brep, { strict: true })`, and `plugin.register()`'s disposer must cleanly unregister from `CadPluginRegistry`.

### 1-Click Install in BaroCSS CAD Studio

Once merged and published to `https://cad-plugins.barocss.com/registry.json`, any user can install and run your plugin in one click via the deep link:

```text
https://cad.barocss.com/?installPlugin=<your-plugin-id>
```

BaroCSS Studio fetches the live registry, verifies the bundle's **`sha384-...` SRI hash** via Web Crypto (`crypto.subtle.digest('SHA-384', ...)`), displays your declared sandbox permissions for user confirmation, and auto-generates the parameter UI directly from your `PluginParamSchema`.
