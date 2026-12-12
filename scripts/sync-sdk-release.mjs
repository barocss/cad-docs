#!/usr/bin/env node
// Synchronizes barocss/cad-docs with a published barocss/cad GitHub Release tag:
//   1. Updates root package.json version, dependencies, and all 13 pnpm.overrides tarball URLs
//   2. Refreshes pnpm-lock.yaml via `pnpm install`
//   3. Shallow-clones barocss/cad at `--branch <tag> --depth 1` into a temp directory
//   4. Regenerates docs/reference/_refusals.md, docs/agent/_tools.md, and docs/public/llms*.txt
//   5. Verifies `pnpm check:docs` and `pnpm build`
//
// Usage:
//   node scripts/sync-sdk-release.mjs --tag v0.3.0 [--dry-run] [--cad-repo <dir>] [--skip-install] [--skip-verify]
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const REPO_ROOT = resolve(import.meta.dirname, '..');
const DEFAULT_CAD_REPO_URL = 'https://github.com/barocss/cad.git';
const RELEASE_DOWNLOAD_BASE = 'https://github.com/barocss/cad/releases/download';
const SEMVER_TAG_RE = /^v(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)$/;

const SDK_PACKAGE_SPECS = Object.freeze([
  Object.freeze({ name: '@barocss/cad', archive: 'barocss-cad' }),
  Object.freeze({ name: '@barocss/cad-frames', archive: 'barocss-cad-frames' }),
  Object.freeze({ name: '@barocss/cad-sheet', archive: 'barocss-cad-sheet' }),
  Object.freeze({ name: '@barocss/cad-parts', archive: 'barocss-cad-parts' }),
  Object.freeze({ name: '@barocss/cad-cae', archive: 'barocss-cad-cae' }),
  Object.freeze({ name: '@barocss/cad-interop', archive: 'barocss-cad-interop' }),
  Object.freeze({ name: '@barocss/cad-projection', archive: 'barocss-cad-projection' }),
  Object.freeze({ name: '@barocss/physics', archive: 'barocss-physics' }),
  Object.freeze({ name: '@barocss/gpu', archive: 'barocss-gpu' }),
  Object.freeze({ name: '@barocss/viewer', archive: 'barocss-viewer' }),
  Object.freeze({ name: '@barocss/cad-react', archive: 'barocss-cad-react' }),
  Object.freeze({ name: '@barocss/cad-model', archive: 'barocss-cad-model' }),
  Object.freeze({ name: '@barocss/cad-cli', archive: 'barocss-cad-cli' }),
]);

const SDK_ARCHIVE_BY_NAME = Object.freeze(
  Object.fromEntries(SDK_PACKAGE_SPECS.map(spec => [spec.name, spec.archive])),
);

function readFlag(flag) {
  const idx = process.argv.indexOf(flag);
  return idx >= 0 && process.argv[idx + 1] ? process.argv[idx + 1] : null;
}

function normalizeTag(raw) {
  const trimmed = (raw ?? '').trim();
  if (!trimmed) {
    throw new Error('Missing required --tag <vX.Y.Z> argument.');
  }
  const tag = trimmed.startsWith('v') ? trimmed : `v${trimmed}`;
  const match = SEMVER_TAG_RE.exec(tag);
  if (!match) {
    throw new Error(`Invalid SemVer release tag "${raw}". Expected e.g. v0.3.0 or v0.3.1-beta.1.`);
  }
  return { tag, version: match[1] };
}

function tarballUrl(archive, tag, version) {
  return `${RELEASE_DOWNLOAD_BASE}/${tag}/${archive}-${version}.tgz`;
}

function runCommand(cmd, args, options = {}) {
  const result = spawnSync(cmd, args, {
    cwd: options.cwd ?? REPO_ROOT,
    encoding: 'utf8',
    stdio: options.capture ? 'pipe' : 'inherit',
    env: options.env ?? process.env,
  });
  if (result.status !== 0) {
    const detail = options.capture ? `\n${(result.stderr || result.stdout || '').trim()}` : '';
    throw new Error(`Command failed (${result.status}): ${cmd} ${args.join(' ')}${detail}`);
  }
  return result;
}

function computeUpdatedPackageJson(pkg, tag, version) {
  const next = structuredClone(pkg);
  const changes = [];

  if (next.version !== version) {
    changes.push({ field: 'version', from: next.version, to: version });
    next.version = version;
  }

  next.dependencies ??= {};
  for (const [pkgName, currentSpec] of Object.entries(next.dependencies)) {
    const archive = SDK_ARCHIVE_BY_NAME[pkgName];
    if (!archive) continue;
    const url = tarballUrl(archive, tag, version);
    if (currentSpec !== url) {
      changes.push({ field: `dependencies.${pkgName}`, from: currentSpec, to: url });
      next.dependencies[pkgName] = url;
    }
  }

  next.pnpm ??= {};
  next.pnpm.overrides ??= {};
  for (const spec of SDK_PACKAGE_SPECS) {
    const url = tarballUrl(spec.archive, tag, version);
    if (next.pnpm.overrides[spec.name] !== url) {
      changes.push({ field: `pnpm.overrides.${spec.name}`, from: next.pnpm.overrides[spec.name] ?? null, to: url });
      next.pnpm.overrides[spec.name] = url;
    }
  }

  return { next, changes };
}

function main() {
  const { tag, version } = normalizeTag(readFlag('--tag'));
  const dryRun = process.argv.includes('--dry-run');
  const skipInstall = process.argv.includes('--skip-install');
  const skipVerify = process.argv.includes('--skip-verify');
  const explicitCadRepo = readFlag('--cad-repo');
  const cadRepoUrl = readFlag('--cad-repo-url') ?? DEFAULT_CAD_REPO_URL;

  const pkgPath = join(REPO_ROOT, 'package.json');
  const currentPkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
  const { next: updatedPkg, changes } = computeUpdatedPackageJson(currentPkg, tag, version);

  if (!dryRun && changes.length > 0) {
    writeFileSync(pkgPath, `${JSON.stringify(updatedPkg, null, 2)}\n`, 'utf8');
  }

  if (!dryRun && !skipInstall) {
    runCommand('pnpm', ['install', '--no-frozen-lockfile']);
  }

  let tempDir = null;
  let cadRepoDir = explicitCadRepo ? resolve(explicitCadRepo) : null;
  const regenerated = [];

  try {
    if (!cadRepoDir) {
      tempDir = mkdtempSync(join(tmpdir(), 'barocss-cad-sync-'));
      cadRepoDir = join(tempDir, 'cad');
      runCommand('git', ['clone', '--depth', '1', '--branch', tag, cadRepoUrl, cadRepoDir], { capture: dryRun });
    } else if (!existsSync(cadRepoDir)) {
      throw new Error(`--cad-repo directory does not exist: ${cadRepoDir}`);
    }

    const extraArgs = dryRun ? ['--dry-run'] : [];
    const refusalsRes = runCommand(
      process.execPath,
      [join(REPO_ROOT, 'scripts/refusals.mjs'), '--cad-repo', cadRepoDir, ...extraArgs],
      { capture: dryRun },
    );
    const toolsRes = runCommand(
      process.execPath,
      [join(REPO_ROOT, 'scripts/agent-tools.mjs'), '--cad-repo', cadRepoDir, ...extraArgs],
      { capture: dryRun },
    );

    if (dryRun) {
      regenerated.push(
        JSON.parse(refusalsRes.stdout.trim()),
        JSON.parse(toolsRes.stdout.trim()),
        { file: 'docs/public/llms*.txt', skippedInDryRun: true },
      );
    } else {
      runCommand(process.execPath, [join(REPO_ROOT, 'scripts/generate-llms.mjs')]);
      regenerated.push('docs/reference/_refusals.md', 'docs/agent/_tools.md', 'docs/public/llms*.txt');
    }
  } finally {
    if (tempDir) {
      rmSync(tempDir, { recursive: true, force: true });
    }
  }

  if (!dryRun && !skipVerify) {
    runCommand('pnpm', ['check:docs']);
    runCommand('pnpm', ['build']);
  }

  console.log(
    JSON.stringify(
      {
        ok: true,
        tag,
        version,
        dryRun,
        sdkPackageCount: SDK_PACKAGE_SPECS.length,
        packageJsonChanges: changes.length,
        changes,
        regenerated,
      },
      null,
      2,
    ),
  );
}

main();
