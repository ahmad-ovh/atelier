# color, hue, accent

The kit turns `color` + `hue` (+ `accent`) into tested colours: body text at
least 7:1 and accent text at least 4.5:1 at every hue. You never write
colour values.

## color (strategy)

Default to **Crisp Light (`paper-neutral` / `paper`)** or **Obsidian Dark (`deep`)**
so every site shares the same clean, architectural surface contrast.

| F | options |
|---|---|
| visual | deep, paper-neutral, paper |
| tech | paper-neutral, deep |
| science | paper-neutral, paper |
| humanities | paper, paper-neutral, deep |
| business | paper-neutral, deep, paper |
| health | paper-neutral, paper |
| education | paper, paper-neutral |
| performance | deep, paper-neutral |

`pick(options, 3)`. If `avoid` mentions dark: remove `deep`. If `likes` mentions
dark/night/black: `deep`. If `likes` mentions white/clean/minimal: `paper-neutral`.

- paper: ink on near-white with crisp white elevated cards; colour only in the accent.
- paper-neutral: crisp neutral light ground with pure white elevated cards; accent carries the brand colour.
- deep: near-neutral obsidian dark with elevated charcoal cards and a crisp high-contrast accent.
- tinted: subtle studio paper tint with crisp white elevated cards (use only if requested).
- saturated: rich dark jewel-tone ground with elevated cards (use only if requested).
- field: paper plus ONE strong accent band (use only if requested).

## hue (0-359)

Curated crisp accents: Cobalt `222`, Emerald `162`, Terracotta `25`, Indigo `255`,
Amber `38`, Teal `185`, Crimson `350`.

If `likes` names a colour, map it (red/crimson 350, terracotta/rust 25,
amber/orange 38, emerald/green 162, teal 185, blue/cobalt 222, indigo 255).
Otherwise `pick(list, 4)`:
visual [25, 38, 222, 162], tech [222, 255, 162, 185], science [222, 185, 162],
humanities [25, 222, 162], business [222, 255, 162], health [185, 162, 222],
education [162, 222, 38], performance [350, 38, 255].

## accent

Leave it out (same as `hue`).

## Banned (change hue or strategy)

- Full-page pastel or neon backgrounds (`tinted`, `saturated`) by default.
- Any purple-to-cyan gradient, neon glow, or second accent colour.
