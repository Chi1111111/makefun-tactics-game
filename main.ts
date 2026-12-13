// Lantern Line — entry program (turn-based tactics game for make.fun).
// The game is the static site in game/index.html (no network, plays
// offline in desktop Chrome). This program stages game/ and
// screenshots/ into the output directory and writes dossier.json
// with the vendored make.fun library, copied unchanged from the kit.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}
const dossier = buildDossier(out, { text_max_bytes: 163840 });
writeFileSync(join(out, "dossier.json"), dossier);
console.log(`Lantern Line dossier (${dossier.length} bytes) written to`, join(out, "dossier.json"));
