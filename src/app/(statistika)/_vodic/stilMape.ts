import type { ExpressionSpecification, StyleSpecification } from "maplibre-gl";

// ---------------------------------------------------------------------------
// VIDEZ ZEMLJEVIDA
//
// Podatki: OpenFreeMap (ploščice OpenStreetMap; brez ključa, računa in
// piškotkov, komercialna raba dovoljena). Videz je naš: mirna siva podlaga, da
// izstopajo samo barvni krogci (izbral Emrah, 24. 12. 2026). Na zemljevidu ni
// tujih lokalov in trgovin, da naši kraji ne tekmujejo z njimi.
//
// `glyphs` namenoma manjka: MapLibre takrat napise nariše s pisavo strani
// (Plus Jakarta Sans), namesto da bi naložil tujo.
// ---------------------------------------------------------------------------

const PODLAGA = "#f7f7f6";
const BIJELA = "#ffffff";
const RUB = "#e3e3e1";
const VODA = "#d3dce1";

const vrste = (...v: string[]): ExpressionSpecification => ["match", ["get", "class"], v, true, false];
const pjesacka: ExpressionSpecification = ["==", ["get", "subclass"], "pedestrian"];

/** Širina črte, ki z bližanjem raste. */
const sirina = (z10: number, z14: number, z18: number): ExpressionSpecification => [
  "interpolate",
  ["exponential", 1.5],
  ["zoom"],
  10,
  z10,
  14,
  z14,
  18,
  z18,
];

export function stilMape(pisava: string): StyleSpecification {
  const srednja = [`${pisava} medium`, pisava];
  const jaka = [`${pisava} bold`, pisava];
  const ime: ExpressionSpecification = ["coalesce", ["get", "name:latin"], ["get", "name"]];
  const izvor = "podloga";
  const obrub = { "text-halo-color": "rgba(255,252,248,0.92)", "text-halo-width": 1.6 };
  const okrugla = { "line-cap": "round", "line-join": "round" } as const;

  return {
    version: 8,
    sources: { [izvor]: { type: "vector", url: "https://tiles.openfreemap.org/planet" } },
    layers: [
      { id: "tlo", type: "background", paint: { "background-color": PODLAGA } },
      {
        id: "zelenilo",
        type: "fill",
        source: izvor,
        "source-layer": "landcover",
        filter: vrste("grass", "wood"),
        paint: { "fill-color": ["match", ["get", "class"], "wood", "#ebeeea", "#f0f2ef"], "fill-opacity": 0.85 },
      },
      { id: "park", type: "fill", source: izvor, "source-layer": "park", minzoom: 11, paint: { "fill-color": "#edf0ec", "fill-opacity": 0.6 } },
      { id: "voda", type: "fill", source: izvor, "source-layer": "water", paint: { "fill-color": VODA } },
      {
        id: "potoci",
        type: "line",
        source: izvor,
        "source-layer": "waterway",
        minzoom: 9,
        paint: { "line-color": VODA, "line-width": sirina(0.8, 2, 6) },
      },
      {
        id: "zgrade",
        type: "fill",
        source: izvor,
        "source-layer": "building",
        minzoom: 13,
        paint: {
          "fill-color": "#ececeb",
          "fill-outline-color": "#dfdfdd",
          "fill-opacity": ["interpolate", ["linear"], ["zoom"], 13, 0, 14.5, 1],
        },
      },
      {
        id: "trgovi",
        type: "fill",
        source: izvor,
        "source-layer": "transportation",
        filter: ["==", ["geometry-type"], "Polygon"],
        paint: { "fill-color": "#fdfdfd" },
      },
      {
        id: "staze",
        type: "line",
        source: izvor,
        "source-layer": "transportation",
        minzoom: 14.5,
        filter: ["all", vrste("path", "track"), ["!", pjesacka]],
        paint: { "line-color": "#dadad8", "line-width": sirina(0.4, 0.8, 2.4), "line-dasharray": [2, 1.6] },
      },
      {
        id: "pruga",
        type: "line",
        source: izvor,
        "source-layer": "transportation",
        minzoom: 11,
        filter: vrste("rail"),
        paint: { "line-color": "#d8d8d6", "line-width": sirina(0.6, 1.2, 3) },
      },
      {
        id: "ulice-rub",
        type: "line",
        source: izvor,
        "source-layer": "transportation",
        minzoom: 13,
        filter: ["any", vrste("minor", "service"), pjesacka],
        layout: okrugla,
        paint: { "line-color": RUB, "line-width": sirina(0.5, 3.4, 17) },
      },
      {
        id: "ceste-rub",
        type: "line",
        source: izvor,
        "source-layer": "transportation",
        filter: vrste("motorway", "trunk", "primary", "secondary", "tertiary"),
        layout: okrugla,
        paint: { "line-color": "#d6d6d3", "line-width": sirina(1.8, 6.4, 25) },
      },
      {
        id: "ulice",
        type: "line",
        source: izvor,
        "source-layer": "transportation",
        minzoom: 12,
        filter: ["any", vrste("minor", "service"), pjesacka],
        layout: okrugla,
        paint: { "line-color": BIJELA, "line-width": sirina(0.3, 2.3, 14.5) },
      },
      {
        id: "ceste",
        type: "line",
        source: izvor,
        "source-layer": "transportation",
        filter: vrste("motorway", "trunk", "primary", "secondary", "tertiary"),
        layout: okrugla,
        paint: {
          "line-color": ["match", ["get", "class"], ["motorway", "trunk"], "#efefec", BIJELA],
          "line-width": sirina(1, 4.8, 22),
        },
      },
      {
        id: "granice",
        type: "line",
        source: izvor,
        "source-layer": "boundary",
        maxzoom: 11,
        filter: ["==", ["get", "admin_level"], 2],
        paint: { "line-color": "#bcbcb8", "line-width": 1.2, "line-dasharray": [3, 2] },
      },
      {
        id: "ime-vode",
        type: "symbol",
        source: izvor,
        "source-layer": "waterway",
        minzoom: 13,
        layout: { "symbol-placement": "line", "text-field": ime, "text-font": srednja, "text-size": 11.5, "text-letter-spacing": 0.08, "symbol-spacing": 420 },
        paint: { "text-color": "#7e919b", "text-halo-color": "rgba(255,255,255,0.7)", "text-halo-width": 1 },
      },
      {
        id: "ime-ulice",
        type: "symbol",
        source: izvor,
        "source-layer": "transportation_name",
        minzoom: 14.5,
        layout: { "symbol-placement": "line", "text-field": ime, "text-font": srednja, "text-size": 10.5, "symbol-spacing": 320 },
        paint: { "text-color": "#a3a39f", "text-halo-color": "rgba(255,255,255,0.9)", "text-halo-width": 1.3 },
      },
      {
        id: "ime-mjesta",
        type: "symbol",
        source: izvor,
        "source-layer": "place",
        maxzoom: 13.5,
        filter: vrste("city", "town"),
        layout: {
          "text-field": ime,
          "text-font": jaka,
          "text-size": ["match", ["get", "class"], "city", 13.5, 11],
          "text-max-width": 8,
          "symbol-sort-key": ["get", "rank"],
        },
        paint: { "text-color": ["match", ["get", "class"], "city", "#57534e", "#8b8b87"], ...obrub },
      },
    ],
  };
}
