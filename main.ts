// Scene-Locked: The Milo Animation Formula — make.fun entry program.
// Writes the formula text to /output/entry.txt (UTF-8, 1..1000 chars).
// Node and Bun compatible: node:fs only, no Bun-only APIs.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = [
  "MILO LOCK every prompt: \"Milo, orange tabby, cream muzzle/chest/paws, exactly 3 forehead stripes, green eyes, pink nose, red collar+brass bell, head:body 1:1.2, cel shading, thick outline\". Sheet ref, IP-Adapter 0.85, seed 4217; reject stripes !=3.",
  "SOUND LOCK, one bed rendered once: rain -18 LUFS unbroken; hum 120+240Hz -26 LUFS (+3dB lit); piano+strings D major 72bpm, one 4-bar motif; non-verbal: 3 mews+purr; -14 LUFS/-1dBTP.",
  "CHAIN: Flux 1.1 Pro keys 1920x1080 CFG3.5/28 -> Kling 2.1 Pro 5s/clip CFG0.5 motion0.6, ends pinned -> re-inject sheet q24f -> Topaz 4K grain0.2 -> grade teal #16323F, amber #FFB84D, 24fps.",
  "S1 wide dolly-in: rainy street, awning. S2 low tracking: wet cobbles, faint hum. S3 close: finds unlit lantern. S4 macro: paw lights it, hum swells. S5 medium: carries it in rain. S6 push-in: curls by glow, rain -4dB, motif resolves.",
  "VISUAL: lantern = only warm source; 35mm feel, shallow DOF. NEG: no morphing, extra limbs/stripes, collar loss, text, photoreal fur, daylight.",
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
