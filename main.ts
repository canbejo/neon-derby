import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const ROOT_DIR = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

const DOSSIER_CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};

function copyDirectory(name: string): void {
  const src = join(ROOT_DIR, name);
  const dest = join(OUTPUT_DIR, name);
  if (!existsSync(src)) return;
  if (resolve(src) === resolve(dest)) return;
  rmSync(dest, { recursive: true, force: true });
  cpSync(src, dest, { recursive: true });
}

function main(): void {
  try {
    mkdirSync(OUTPUT_DIR, { recursive: true });
    copyDirectory('game');
    copyDirectory('screenshots');

    const dossierBytes = buildDossier(OUTPUT_DIR, DOSSIER_CAPS);
    writeFileSync(join(OUTPUT_DIR, 'dossier.json'), dossierBytes);
  } catch (err) {
    if (err instanceof DossierError) {
      const limitNote = err.limit !== null ? ` [limit: ${err.limit}]` : '';
      console.error(`DossierError: ${err.message}${limitNote}`);
    } else if (err instanceof Error) {
      console.error(`${err.name}: ${err.message}`);
    } else {
      console.error(String(err));
    }
    process.exit(1);
  }
}

main();
