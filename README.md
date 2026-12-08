# Scene-Locked: The Milo Animation Formula

[![make.fun](https://img.shields.io/badge/make.fun-bounty-2ea44f)](https://make.fun/c/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![entry](https://img.shields.io/badge/entry-formula-blue)](https://make.fun/c/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![judge](https://img.shields.io/badge/judge-glm--5.3--flash-orange)](https://make.fun/c/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

A production formula for AI animation video of *Milo the Orange Cat and the
Rain Lantern*: a verbatim character-lock prompt block, a single continuous
sound bed (rain + lantern hum + one musical motif), a named tool chain with
fixed settings, and a scene-by-scene application from the first rainy street
to the lantern's glow.

## Run

```sh
node --experimental-strip-types main.ts   # or: bun run main.ts
cat /output/entry.txt
```

The program writes the formula (UTF-8, at most 1000 characters) to
`/output/entry.txt`.

## Method

- Character lock: one token string pasted unchanged into every scene prompt,
  a 5-view reference sheet at fixed IP-Adapter weight, one seed throughout,
  and a reject rule keyed to Milo's three forehead stripes.
- Sound lock: one rain bed and one lantern hum rendered once and carried
  across all scenes; a single 4-bar motif; Milo stays non-verbal.
- Visual lock: one palette with the lantern as the only warm source.
