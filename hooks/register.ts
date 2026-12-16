import type { Register } from 'claude-code'

// Past-tense words for the line that ends each turn ("Mijoté for 12s").
// Add your own here, then run /reload-plugins.
const PARISIAN = [
  'Baguetted', 'Croissanted', 'Râled', 'Kiffed', 'Galéred', 'Charbonned', 'Flemmed',
  'Phosphoré', 'Turbiné', 'Bidouillé', 'Ramé', 'Mijoté', 'Poireauté', 'Cogité',
  'Glandouillé', 'Zoné', 'Pédalé', 'Taffé', 'Tchatché', 'Râlé en terrasse', 'Bouzoued',
]

// The line is redrawn many times, so the pick must be the same every time:
// hash the built-in word and the duration instead of rolling a dice.
const hash = (s: string): number => {
  let n = 2166136261
  for (const ch of s) n = Math.imul(n ^ ch.codePointAt(0)!, 16777619) >>> 0
  return n
}

export const register: Register = on => {
  on('ui.render', { component: 'TurnDuration' }, ($, e, next) => {
    const n = hash(`${e.props.word}|${e.props.durationMs}`)
    if (n % 2 === 0) return next(e) // keep Claude's own word half the time
    const word = PARISIAN[(n >>> 1) % PARISIAN.length] ?? e.props.word
    return next({ ...e, props: { ...e.props, word } })
  })
}
