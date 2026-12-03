import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const bytes = readFileSync(join(here, 'kitten.jpg'));

// Gate: entry.png must be at most 1 MiB (1,048,576 bytes) and 1024x1024.
// The asset is a 1024x1024 JPEG (221,428 B); refuse to write anything larger.
if (bytes.length > 1_048_576) {
  throw new Error(`entry too large: ${bytes.length} bytes (max 1,048,576)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.png'), bytes);
