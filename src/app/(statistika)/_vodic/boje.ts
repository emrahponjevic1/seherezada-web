// Barve skupin v vodniku. Vse so iz palete v CLAUDE.md; `jaka` je dovolj temna
// za belo ikono na zemljevidu in za ikono na svetli podlagi `blaga`.

export const BOJE = {
  narandza: { jaka: "#c2410c", blaga: "#fff0e2" },
  jantar: { jaka: "#92400e", blaga: "#fdf1d3" },
  bordo: { jaka: "#a41023", blaga: "#fdecec" },
  zelena: { jaka: "#047857", blaga: "#e6f7ef" },
  tamna: { jaka: "#44403c", blaga: "#f3ede3" },
} as const;

export type Boja = keyof typeof BOJE;

/** Barvi kot spremenljivki CSS: --jaka in --blaga. */
export function bojaCss(b: Boja): React.CSSProperties {
  return { "--jaka": BOJE[b].jaka, "--blaga": BOJE[b].blaga } as React.CSSProperties;
}
