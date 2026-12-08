// Scene-Locked: The Milo Animation Formula — revision 2 entry program.
// Writes the formula text to entry.txt inside the grader output directory.

import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  'MILO LOCK: "Milo, orange tabby, cream muzzle/chest/paws, 3 forehead stripes, green eyes, pink nose, red collar+brass bell, head:body 1:1.2, cel shading, thick outline". Sheet F/S/B, IP .85, seed 4217.',
  'LANTERN LOCK: "brass lantern, 6 panes, teardrop flame, dented base"; same ref; unlit S1-3, lit S4-6.',
  "SOUND one bed (Reaper): rain -18 LUFS nonstop; hum 120+240Hz -26 (+3dB lit); piano+strings D 72bpm motif bars1-2 S1-3, full S4-6; mews+purr, bell S3; -14 LUFS.",
  "CHAIN: Flux 1.1 Pro 1080p CFG3.5/28 -> still vs sheet OK BEFORE animate -> Kling 2.1 Pro 5s CFG0.5 motion0.6, last=next first, ends pinned -> sheet q24f -> Topaz 4K -> DaVinci teal #16323F amber #FFB84D 24fps.",
  "S1 dolly-in rainy street. S2 tracking cobbles, faint hum. S3 close finds lantern unlit. S4 macro paw lights it, hum swells. S5 medium carries it, warm rim. S6 push-in curls by glow, rain -4dB.",
  "QC reject stripes!=3/no collar/eye shift/panes!=6/hum gap>.1s/dE>5; regen ONE variable. NEG morph, limbs, text, daylight.",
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
