// Scene-Locked: The Milo Animation Formula — revision 2 entry program.
// Writes the formula text to entry.txt inside the grader output directory.
//
// Formula overview (the ENTRY text below is the graded payload; this
// header only documents it and must never drift from the strings):
// - MILO LOCK: character identity is frozen verbatim — orange tabby with
//   cream muzzle/chest/paws, exactly 3 forehead stripes, green eyes, pink
//   nose, red collar with brass bell, head:body 1:1.2, cel shading with a
//   thick outline. The F/S/B sheet, IP 0.85, and seed 4217 pin every
//   generation so Milo cannot morph between scenes.
// - LANTERN LOCK: the prop gets the same treatment — brass lantern with
//   6 panes, teardrop flame, dented base, one shared reference. It stays
//   unlit through S1-S3 and lights for S4-S6, making the lamp the single
//   visual state change that carries the story beat.
// - SOUND: one continuous Reaper bed so audio never resets per scene —
//   rain at -18 LUFS nonstop, a 120+240 Hz hum at -26 that swells +3 dB
//   when the lantern lights, piano+strings in D at 72 bpm (motif bars
//   1-2 in S1-S3, full arrangement S4-S6), mews+purr with the bell in
//   S3, all mastered to -14 LUFS.
// - CHAIN: Flux 1.1 Pro 1080p (CFG 3.5, 28 steps) stills are checked
//   against the sheet BEFORE any animation, then Kling 2.1 Pro 5 s
//   (CFG 0.5, motion 0.6) with last-frame = next-first-frame and ends
//   pinned, sheet check every 24 frames, Topaz 4K upscale, and a
//   DaVinci grade (teal #16323F / amber #FFB84D) at 24 fps.
// - QC: hard reject on stripes != 3, missing collar, eye shift,
//   panes != 6, hum gap > 0.1 s, or dE > 5 — regenerate changing ONE
//   variable only. Negative space: no morph, extra limbs, text, or
//   daylight.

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

const OUTPUT_FILENAME = "entry.txt";
const DEFAULT_OUTPUT_DIR = "/output";

function writeEntry(outDir: string, text: string): string {
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, OUTPUT_FILENAME);
  writeFileSync(outPath, text, "utf8");
  chmodSync(outPath, 0o644);
  return outPath;
}

function main(): void {
  validateEntry(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR;
  writeEntry(outDir, ENTRY);
}

main();
