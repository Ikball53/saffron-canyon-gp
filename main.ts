// Saffron Canyon GP — make.fun entrypoint.
//
// Copies the playable game and its screenshots into the output
// directory, then builds the dossier with the vendored kit code
// and writes it next to them. Deterministic: the same input tree
// always produces byte-identical output.

import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
// The grader sets MAKEFUN_OUTPUT_DIR; /output is the documented fallback.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// Caps from the competition gate. Passing all of them makes this
// program refuse exactly where the scorer would refuse.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function stageEntry() {
  mkdirSync(outputDir, { recursive: true });
  cpSync(join(here, 'game'), join(outputDir, 'game'), { recursive: true });
  cpSync(join(here, 'screenshots'), join(outputDir, 'screenshots'), {
    recursive: true,
  });
}

function main() {
  stageEntry();
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log(
    'saffron-canyon-gp: wrote game/, screenshots/ and dossier.json (' +
      dossier.length +
      ' bytes) to ' +
      outputDir,
  );
}

try {
  main();
} catch (err) {
  if (err instanceof DossierError) {
    console.error('dossier refused: ' + err.message);
    if (err.limit) console.error('limit: ' + err.limit);
  } else {
    console.error(err);
  }
  process.exit(1);
}
