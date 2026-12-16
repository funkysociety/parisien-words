# 🥖 parisien-words

A tiny [Claude Code](https://claude.com/claude-code) mod that makes Claude sound a bit more Parisian.

At the end of every answer Claude Code prints a line like **"Baked for 12s"**. About half the time this mod swaps that word for Parisian slang:

> ✻ **Mijoté** for 12s · ✻ **Poireauté** for 2m 30s · ✻ **Râlé en terrasse** for 45s · ✻ **Croissanted** for 8s

The other half keeps Claude's own words, for variety. Each line keeps its word when the screen redraws, so nothing flickers.

## The words

Baguetted · Croissanted · Râled · Kiffed · Galéred · Charbonned · Flemmed · Phosphoré · Turbiné · Bidouillé · Ramé · Mijoté · Poireauté · Cogité · Glandouillé · Zoné · Pédalé · Taffé · Tchatché · Râlé en terrasse · Bouzoued

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install parisien-words --marketplace funkysociety/parisien-words
```

From a shell:

```
claude plugin install parisien-words --marketplace funkysociety/parisien-words
```

In the desktop app, where `/plugin` does not run: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `funkysociety/parisien-words`, then **Add plugin**.

Answer `y` to add the marketplace, then press Enter to install for your user. The mod is active right away.

## Bonus: Parisian words while Claude thinks

The mod covers the end-of-turn line. For the words shown *while* Claude works ("Onioning…"), add this to `~/.claude/settings.json`; no mod is needed:

```json
"spinnerVerbs": {
  "mode": "append",
  "verbs": [
    "Baguetting", "Croissanting", "Râling", "Kiffing", "Galéring", "Charbonning", "Bouzouing",
    "Se creusant le ciboulot", "Taillant la bavette", "Attendant la ligne 13",
    "Bouchonnant sur le périph", "Ça passe crème", "Tranquille Émile", "Wesh, ça charge"
  ]
}
```

## Make it yours

Add words to the `PARISIAN` list in [`hooks/register.ts`](hooks/register.ts), then run `/reload-plugins`.

To turn the mod off, open `/plugin` and disable **parisien-words**.
