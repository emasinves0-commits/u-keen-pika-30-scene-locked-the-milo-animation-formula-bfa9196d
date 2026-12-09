import { writeFileSync, chmodSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Milo 30-scene-locked formula entry builder.
// Output is fixed at 6 lines and must stay within the byte budget.
const MAX_BYTES = 1000;
const EXPECTED_LINES = 6;
const ENTRY_NAME = "entry.txt";

interface LineSpec {
  id: string;
  requiredTokens: string[];
  builder: () => string;
}

function buildMiloLine(): string {
  const lock =
    "Milo, orange tabby, cream muzzle/chest/paws, 3 forehead stripes, green eyes, pink nose, red collar+brass bell, head:body1:1.2, cel-shaded, thick outline";
  const sheet = "Sheet F/S/B, IP.85, seed 4217.";
  return `MILO LOCK verbatim all prompts: "${lock}". ${sheet}`;
}

function buildLanternLine(): string {
  const material = "brass,6 panes,teardrop,dented";
  const states = "unlit S1-3, lit S4-6.";
  return `LANTERN "${material}"; ${states}`;
}

function buildSoundLine(): string {
  const rain = "rain -18LUFS nonstop (-4dB S6)";
  const hum = "hum 120+240Hz -26 (+3dB lit)";
  const music = "piano+strings D 72bpm bars1-2 S1-3 full S4-6 resolves";
  const foley = "mew+bell S3, purr S6";
  const master = "-14LUFS/-1dBTP.";
  return `SOUND 1 bed Reaper: ${rain}; ${hum}; ${music}; ${foley}; ${master}`;
}

function buildChainLine(): string {
  const still = "Flux1.1Pro 1080p CFG3.5/28 -> still vs sheet OK BEFORE animate";
  const motion = "Kling2.1Pro 5s CFG0.5 motion0.6 denoise.35, last=next, ends pinned";
  const conform = "q24f -> Topaz 4K -> DaVinci teal #16323F amber #FFB84D/2700K 24fps.";
  return `CHAIN: ${still} -> ${motion} -> ${conform}`;
}

function buildScenesLine(): string {
  const scenes: string[] = [
    "S1 dolly-in rainy street.",
    "S2 tracking cobbles, hum.",
    "S3 close: lantern unlit, bell+mew.",
    "S4 macro paw lights it, hum swells, sole warm light.",
    "S5 medium carries it, rim 35mm DOF.",
    "S6 push-in curls by glow, purr.",
  ];
  return scenes.join(" ");
}

function buildQcLine(): string {
  const reject = "reject stripes!=3/no collar/eye shift/panes!=6/hum gap>.1s/dE>5; regen1var.";
  const neg = "NEG morph, limbs, text, photoreal, daylight.";
  return `QC ${reject} ${neg}`;
}

const LINE_SPECS: LineSpec[] = [
  { id: "milo", requiredTokens: ["MILO LOCK", "4217"], builder: buildMiloLine },
  { id: "lantern", requiredTokens: ["LANTERN"], builder: buildLanternLine },
  { id: "sound", requiredTokens: ["SOUND", "-18LUFS", "-1dBTP"], builder: buildSoundLine },
  { id: "chain", requiredTokens: ["CHAIN", "2700K"], builder: buildChainLine },
  {
    id: "scenes",
    requiredTokens: ["S1", "S2", "S3", "S4", "S5", "S6"],
    builder: buildScenesLine,
  },
  { id: "qc", requiredTokens: ["QC", "NEG"], builder: buildQcLine },
];

const KEY_NUMBERS: string[] = ["-18LUFS", "-1dBTP", "4217", "2700K"];

function assembleEntry(): string {
  const lines: string[] = LINE_SPECS.map((spec) => spec.builder());
  return lines.join("\n");
}

function validateEntry(text: string): void {
  const byteLength = Buffer.byteLength(text, "utf8");
  if (byteLength > MAX_BYTES) {
    throw new Error(`entry too long: ${byteLength} bytes exceeds ${MAX_BYTES}`);
  }
  const lines = text.split("\n");
  if (lines.length !== EXPECTED_LINES) {
    throw new Error(`expected ${EXPECTED_LINES} lines, got ${lines.length}`);
  }
  for (let i = 0; i < LINE_SPECS.length; i++) {
    const spec = LINE_SPECS[i];
    const line = lines[i];
    if (line.length === 0) {
      throw new Error(`line ${i + 1} (${spec.id}) is empty`);
    }
    for (const token of spec.requiredTokens) {
      if (!line.includes(token)) {
        throw new Error(`line ${i + 1} (${spec.id}) missing token: ${token}`);
      }
    }
  }
  for (const num of KEY_NUMBERS) {
    if (!text.includes(num)) {
      throw new Error(`entry missing key number: ${num}`);
    }
  }
  const sceneLine = lines[4];
  for (const tag of ["S1", "S2", "S3", "S4", "S5", "S6"]) {
    if (!sceneLine.includes(tag)) {
      throw new Error(`scene line missing ${tag}`);
    }
  }
}

function resolveOutputDir(): string {
  // Prefer the platform-provided output directory when present.
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return process.cwd();
}

function writeEntry(text: string): string {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, ENTRY_NAME);
  writeFileSync(outPath, text, "utf8");
  chmodSync(outPath, 0o644);
  return outPath;
}

function main(): void {
  try {
    const entry = assembleEntry();
    validateEntry(entry);
    const outPath = writeEntry(entry);
    const bytes = Buffer.byteLength(entry, "utf8");
    console.log(`wrote ${outPath} (${bytes} bytes)`);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`error: ${message}`);
    process.exit(1);
  }
}

main();
