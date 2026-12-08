// Scene-Locked: The Milo Animation Formula — revision 3 entry program.
// Writes the formula text to entry.txt inside the grader output directory.

import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  'MILO LOCK verbatim all prompts: "Milo, orange tabby, cream muzzle/chest/paws, 3 forehead stripes, green eyes, pink nose, red collar+brass bell, head:body1:1.2, cel-shaded, thick outline". Sheet F/S/B, IP.85, seed 4217.',
  'LANTERN "brass,6 panes,teardrop,dented"; unlit S1-3, lit S4-6.',
  "SOUND 1 bed Reaper: rain -18LUFS nonstop (-4dB S6); hum 120+240Hz -26 (+3dB lit); piano+strings D 72bpm bars1-2 S1-3 full S4-6 resolves; mew+bell S3, purr S6; -14LUFS/-1dBTP.",
  "CHAIN: Flux1.1Pro 1080p CFG3.5/28 -> still vs sheet OK BEFORE animate -> Kling2.1Pro 5s CFG0.5 motion0.6 denoise.35, last=next, ends pinned -> q24f -> Topaz 4K -> DaVinci teal #16323F amber #FFB84D/2700K 24fps.",
  "S1 dolly-in rainy street. S2 tracking cobbles, hum. S3 close: lantern unlit, bell+mew. S4 macro paw lights it, hum swells, sole warm light. S5 medium carries it, rim 35mm DOF. S6 push-in curls by glow, purr.",
  "QC reject stripes!=3/no collar/eye shift/panes!=6/hum gap>.1s/dE>5; regen1var. NEG morph, limbs, text, photoreal, daylight.",
].join("\n");

function validateEntry(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry length ${chars} outside 1..1000`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
}

function main(): void {
  validateEntry(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  chmodSync(outPath, 0o644);
}

main();
