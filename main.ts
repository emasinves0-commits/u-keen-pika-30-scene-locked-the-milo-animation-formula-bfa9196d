// Scene-Locked: The Milo Animation Formula — make.fun entry program.
// Writes the formula text to /output/entry.txt (UTF-8, 1..1000 chars).
// Node and Bun compatible: node:fs only, no Bun-only APIs.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = [
  "MILO LOCK all prompts: \"Milo, orange tabby, cream muzzle/chest/paws, exactly 3 forehead stripes, green eyes, pink nose, red collar+brass bell, head:body 1:1.2, cel shading, thick outline\". Sheet, IP-Adapter .85, seed 4217; reject stripes!=3, no collar.",
  "SOUND LOCK, one bed (Reaper): rain -18 LUFS nonstop; hum 120+240Hz -26 LUFS (+3dB lit); piano+strings D major 72bpm, 4-bar motif (bars1-2: S1-3, full: S4-6); non-verbal: mews+purr, bell S3; -14 LUFS/-1dBTP.",
  "CHAIN: Flux 1.1 Pro keys 1080p CFG3.5/28 -> Kling 2.1 Pro 5s/clip CFG0.5 motion0.6, ends pinned -> sheet q24f -> Topaz 4K grain0.2 -> DaVinci teal #16323F, amber #FFB84D, 24fps.",
  "S1 dolly-in: rainy street. S2 tracking: wet cobbles, faint hum. S3 close: finds lantern, unlit. S4 macro: paw lights it, hum swells. S5 medium: carries it in rain, warm rim. S6 push-in: curls by glow, rain -4dB, motif resolves.",
  "VISUAL: lantern = sole warm source; 35mm, DOF. NEG: no morphing, extra limbs/stripes, collar loss, text, photoreal fur, daylight.",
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
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
}

main();
