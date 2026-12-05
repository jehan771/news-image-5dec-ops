// news-image-20261205 — "The World, Saturday 5 December 2026".
// A one-page newspaper image summing up 5 December 2026's world news.
// The image is built into this repository (entry.png) and this program
// copies it, byte for byte, to /output/entry.png. No network, no
// randomness: two runs write identical bytes.
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  rmSync,
  statSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SOURCE = join(HERE, "entry.png");
const OUT_DIR = "/output";
const DEST = join(OUT_DIR, "entry.png");

// Clear the contents of /output without touching the folder itself:
// the grader's mount point must stay exactly as it is.
function clearOutputDir(): void {
  mkdirSync(OUT_DIR, { recursive: true });
  for (const name of readdirSync(OUT_DIR)) {
    rmSync(join(OUT_DIR, name), { recursive: true, force: true });
  }
  if (!existsSync(OUT_DIR) || !statSync(OUT_DIR).isDirectory()) {
    throw new Error("/output is not a readable directory after cleanup");
  }
}

// Copy the bundled image to /output/entry.png and verify the copy
// matches the source byte for byte (same size), so the run is
// deterministic and the delivered file is whole.
function main(): void {
  if (!existsSync(SOURCE)) {
    throw new Error(`bundled image missing: ${SOURCE}`);
  }
  const sourceSize = statSync(SOURCE).size;
  if (sourceSize > 1048576) {
    throw new Error(`bundled image exceeds 1 MiB: ${sourceSize} bytes`);
  }
  clearOutputDir();
  copyFileSync(SOURCE, DEST);
  const destSize = statSync(DEST).size;
  if (destSize !== sourceSize) {
    throw new Error(
      `copy size mismatch: source ${sourceSize} bytes, dest ${destSize} bytes`,
    );
  }
  console.log(`wrote ${DEST} (${destSize} bytes)`);
}

main();
