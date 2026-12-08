// Scene-Locked: The Milo Animation Formula — make.fun entry program.
// Writes the formula text to entry.txt inside the grader output directory.

import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `FORMULA: each prompt = [MILO]+[SCENE]+[LOOK], blocks verbatim; drift starts where wording changes.
MILO: "Milo, round orange tabby, cream muzzle/chest, 3 forehead stripes, big green eyes, pink nose, short legs, teal collar, brass bell, flat 2D storybook, ink outlines, watercolour fills."
LOOK: "blue-grey rainy street, wet reflections, lantern amber the only warm light, 35mm push-in, #1d3557 shadows, #ffb703 highlights."
CHAIN: Midjourney v7 (--ar 16:9 --sref [sheet] --sw 250 --seed 42), same 3 refs always; Kling 2.1 (5s, creativity 0.3); each scene opens on the prior last frame, never text alone; Topaz Proteus grain 12; one LUT.
SCENES: 1 Milo shakes rain off under an awning. 2 A lantern glows in a puddle; he follows it. 3 Alley chase, lantern ahead. 4 Rooftop: it rises, rain thins. 5 Dawn warms his fur.
SOUND: rain bed (-18 LUFS); lantern hum (220Hz + breath noise) from scene 2; felt piano 72 BPM, same 4-note motif per scene; no voices. Bed across the edit; cuts never break it.`;

function validateEntry(text: string): void {
  // Gate: UTF-8 text of 1 to 1000 characters, not only white space.
  if (text.length < 1 || text.length > 1000) {
    const over = text.length - 1000;
    throw new Error(
      over > 0
        ? `entry exceeds the 1000-character gate by ${over} character(s)`
        : `entry length ${text.length} below the 1-character gate`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  for (const ch of text) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 && ch !== "\n") {
      throw new Error(`control character U+${code.toString(16)} in entry`);
    }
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
