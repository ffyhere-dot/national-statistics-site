// China in Numbers — the entrypoint (Node 22, standard library only).
//
// The site lives in app/ beside this file: plain static files a browser opens
// at app/index.html (ES modules, CSS, no build step), with all of its numbers
// in its own data.js. Nothing it runs, styles or shows loads over the
// network. This program hands the site in: it copies app/ and screenshots/
// to the output directory and writes dossier.json, the summary the judge
// reads, with the vendored make.fun library. Leave vendor/makefun-frontend.ts
// exactly as the kit shipped it: the scorer rebuilds the dossier with its own
// copy and compares the two byte for byte.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve the site itself with any static server, e.g.:
//   python3 -m http.server 8080 --directory app

import { cpSync, existsSync, lstatSync, mkdirSync, openSync, closeSync, readSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-frontend.ts';
import type { DossierCaps } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps: at most 4 screenshots, each at most 256 KiB; app/ at
// most 993 files and directories and 16 MiB in all; the dossier's text at
// most 160 KiB. buildDossier refuses anything over them.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log(`Wrote ${join(out, 'dossier.json')}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(dossierRefusalReport(out, caps, err));
  process.exitCode = 1;
}

// Every refusal buildDossier would make of `dir` under `caps`, one line each.
// buildDossier itself stops at the first, so this lists them all for a local run.
function dossierRefusals(dir: string, caps: DossierCaps): string[] {
  const found: string[] = [];
  const n = (v: number): string => v.toLocaleString('en-US');
  const appDir = join(dir, 'app');
  let appEntries = 0;
  let appBytes = 0;
  try {
    const stack: string[] = [''];
    while (stack.length > 0) {
      const rel = stack.pop()!;
      for (const e of readdirSync(rel === '' ? appDir : join(appDir, rel), { withFileTypes: true })) {
        appEntries++;
        const p = rel === '' ? e.name : `${rel}/${e.name}`;
        if (e.isDirectory()) stack.push(p);
        else if (e.isFile()) appBytes += lstatSync(join(appDir, p)).size;
        else found.push(`dossier: app/${p} is not a plain file`);
      }
    }
  } catch {
    found.push('dossier: app/ is missing or cannot be read');
  }
  if (appEntries > (caps.app_max_files ?? Infinity)) {
    found.push(`dossier cap: app/ has ${n(appEntries)} entries (max ${n(caps.app_max_files!)})`);
  }
  if (appBytes > (caps.app_max_bytes ?? Infinity)) {
    found.push(`dossier cap: app/ totals ${n(appBytes)} bytes (max ${n(caps.app_max_bytes!)})`);
  }
  if (!existsSync(join(appDir, 'index.html'))) {
    found.push('dossier: app/index.html is missing');
  }
  const shotsDir = join(dir, 'screenshots');
  try {
    const shots = readdirSync(shotsDir, { withFileTypes: true })
      .filter((e) => e.isFile() && !e.name.startsWith('.'))
      .map((e) => e.name)
      .sort();
    if (shots.length === 0) found.push('dossier: screenshots/ holds no image');
    if (shots.length > (caps.screenshots?.max ?? 4)) {
      found.push(`dossier cap: screenshots/ has ${n(shots.length)} files (max ${caps.screenshots?.max ?? 4})`);
    }
    const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    for (const name of shots) {
      const bytes = lstatSync(join(shotsDir, name)).size;
      if (bytes > (caps.screenshots?.max_bytes ?? 262144)) {
        found.push(`dossier cap: screenshots/${name} is ${n(bytes)} bytes (max ${n(caps.screenshots?.max_bytes ?? 262144)})`);
      }
      const head = Buffer.alloc(8);
      const fd = openSync(join(shotsDir, name), 'r');
      try {
        readSync(fd, head, 0, 8, 0);
      } finally {
        closeSync(fd);
      }
      if (!head.equals(png) && !(head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff)) {
        found.push(`dossier: screenshots/${name} is neither a PNG nor a JPEG`);
      }
    }
  } catch {
    found.push('dossier: screenshots/ is missing or cannot be read');
  }
  return found;
}

function dossierRefusalReport(dir: string, caps: DossierCaps, err: Error): string {
  let found: string[] = [];
  try {
    found = dossierRefusals(dir, caps);
  } catch {
    // A file that went away mid-walk: buildDossier's own words still follow.
  }
  if (found.length === 0) return `main.ts: no dossier.json written: ${err.message}`;
  return [
    `main.ts: no dossier.json written: buildDossier refuses this entry (${found.length} reason${found.length === 1 ? '' : 's'}):`,
    ...found.map((line) => `  ${line}`),
    `(buildDossier stopped at the first it met: ${err.message})`,
  ].join('\n');
}
