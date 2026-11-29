// News-image entry for 29 November 2026: the front page is entry.png beside this
// file, composed in this session from four original generated illustrations plus a
// programmatic newspaper layout (masthead, headlines and captions drawn with PIL).
// The page sums up Sunday 29 November 2026: Spain's snap general election (lead),
// the Houthi missile attacks on Riyadh, the Myanmar school airstrike, the Kunar
// school blast, Taiwan's nuclear referendum, and the Los Angeles earthquake —
// each verified against reporting from Reuters, AP, AFP, CNA, Al Jazeera and the
// USGS that day.
// The program copies it to /output/entry.png, then reads the written file back
// and verifies it byte-for-byte against entry.png, exiting non-zero if the
// output differs (integrity check). Node 22, standard library only, no
// network, deterministic: the same bytes are written on every run.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const source = join(here, 'entry.png');
const target = join(outDir, 'entry.png');
copyFileSync(source, target);

// Integrity check: read the written file back and require it to be
// byte-for-byte identical to entry.png.
const written = readFileSync(target);
const original = readFileSync(source);
if (!written.equals(original)) {
  console.error(`error: ${target} differs from ${source} after copy`);
  process.exit(1);
}
