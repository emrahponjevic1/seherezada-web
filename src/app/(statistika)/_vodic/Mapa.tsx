"use client";

import { useEffect, useRef, useState } from "react";
import type { ExpressionSpecification, GeoJSONSource, Map as MMapa, MapMouseEvent, Popup } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { IKONE, type ImeZnaka } from "./ikone";
import { stilMape } from "./stilMape";
import s from "./Vodic.module.css";

// ---------------------------------------------------------------------------
// ZEMLJEVID S KRAJI
//
// MapLibre + OpenFreeMap (glej stilMape.ts): brez ključa, brez piškotkov in
// brez računa. Kraji so barvni krogci z ikono; ime se izpiše ob krogcu,
// kadar je zanj prostor, sicer ob tapu.
//
// Kraj izbere gost v seznamu ali na zemljevidu; oboje gre skozi `izabrano` v
// Pregled.tsx. Izbran kraj se pokaže skupaj s hostlom, da je vidna razdalja,
// gumb za navigacijo pa je v vrstici seznama.
//
// Zemljevid je dodatek, seznam pod njim je bistvo: brez WebGL ali signala se
// okvir skrči, stran pa deluje naprej.
// ---------------------------------------------------------------------------

export interface TackaMape {
  id: string;
  ime: string;
  lat: number;
  lng: number;
  znak: ImeZnaka;
  /** Barva krogca, #rrggbb. */
  boja: string;
  daleko: boolean;
}

const IZVOR = "mjesta";
/** Oznaka hiše hostla, tudi kadar je izbrana s tapom na zemljevidu. */
const HOSTEL = "hostel";
const SLOJEVI = ["mjesta-krug", "mjesta-ime"];
/** Slike rišemo v trikratni velikosti, da so ostre tudi na telefonu. */
const GUSTOCA = 3;
/** Premera krogcev, rob za senco in velikost imena, v slikovnih pikah. */
const PROMJER = 32;
const HOSTEL_PROMJER = 36;
const SJENA = 5;
const PISMO = 12;

export default function Mapa({
  tacke,
  sve,
  izabrano,
  onIzbor,
  hostel,
  natpisHostela,
  natpisMape,
}: {
  /** Kraji, ki so trenutno izbrani s filtrom. */
  tacke: TackaMape[];
  /** Ali je izbran ves seznam: takrat oddaljeni kraji ne raztegnejo pogleda. */
  sve: boolean;
  /** Kraj, ki je odprt v seznamu. */
  izabrano: string | null;
  /** Tap na krogec; null, kadar gost tapne prazen zemljevid. Mora biti stabilna. */
  onIzbor: (id: string | null) => void;
  hostel: { lat: number; lng: number };
  natpisHostela: string;
  natpisMape: string;
}) {
  const okvir = useRef<HTMLDivElement>(null);
  const oblacekRef = useRef<Popup | null>(null);
  const [mapa, setMapa] = useState<MMapa | null>(null);
  const [nema, setNema] = useState(false);

  // 1. Zemljevid nastane enkrat; filter ga ne naloži znova.
  useEffect(() => {
    let m: MMapa | null = null;
    let prekinuto = false;

    (async () => {
      const pisava = getComputedStyle(document.documentElement).getPropertyValue("--font-jakarta").split(",")[0].replace(/["']/g, "").trim() || "sans-serif";
      const [{ default: ml }, { default: TinySDF }] = await Promise.all([
        import("maplibre-gl"),
        import("@mapbox/tiny-sdf"),
        // Napisi se narišejo v sliko, zato mora biti pisava naložena prej.
        ...[500, 700].map((d) => document.fonts.load(`${d} 24px "${pisava}"`, "ačšž").catch(() => [])),
      ]);
      if (prekinuto || !okvir.current) return;

      m = new ml.Map({
        container: okvir.current,
        style: stilMape(pisava),
        center: [hostel.lng, hostel.lat],
        zoom: 14,
        maxZoom: 18.5,
        attributionControl: { compact: false },
        dragRotate: false,
        pitchWithRotate: false,
        touchPitch: false,
        locale: { "Map.Title": natpisMape },
      });
      popraviSlova(m, TinySDF);
      m.touchZoomRotate.disableRotation();
      m.addControl(new ml.NavigationControl({ showCompass: false }), "top-right");
      oblacekRef.current = new ml.Popup({ closeButton: false, closeOnClick: false, offset: 20, maxWidth: "190px", focusAfterOpen: false, className: s.oblacek });

      m.on("load", () => {
        if (prekinuto || !m) return;
        m.addSource(IZVOR, { type: "geojson", data: { type: "FeatureCollection", features: [] } });
        // Višji sloj ima prednost pri prostoru: imena se umaknejo krogcem.
        m.addLayer({
          id: "mjesta-ime",
          type: "symbol",
          source: IZVOR,
          layout: {
            "text-field": ["get", "ime"],
            "text-font": [`${pisava} bold`, pisava],
            "text-size": PISMO,
            "text-variable-anchor": ["left", "right", "top", "bottom"],
            "text-radial-offset": ["get", "odmak"],
            "text-justify": "auto",
            "text-max-width": 9,
            "text-padding": 2,
            "symbol-sort-key": ["get", "red"],
          },
          paint: { "text-color": ["get", "boja"], "text-halo-color": "rgba(255,252,248,0.95)", "text-halo-width": 1.8 },
        });
        m.addLayer({
          id: "mjesta-krug",
          type: "symbol",
          source: IZVOR,
          layout: { "icon-image": ["get", "slika"], "icon-size": ["get", "velicina"], "icon-allow-overlap": true, "icon-padding": 0, "symbol-sort-key": ["get", "visina"] },
        });
        setMapa(m);
      });
    })().catch(() => {
      if (!prekinuto) setNema(true);
    });

    return () => {
      prekinuto = true;
      m?.remove();
      setMapa(null);
    };
  }, [hostel, natpisMape]);

  // 2. Krogci se zamenjajo ob vsaki izbiri filtra.
  useEffect(() => {
    // Odstranjen zemljevid nima več sloga; React ga lahko tu še enkrat poda.
    if (!mapa?.style) return;
    let prekinuto = false;

    // Kraj v isti stavbi bi prekril hišico hostla, zato ga predstavlja ona.
    const uZgradi = tacke.filter((t) => t.lat === hostel.lat && t.lng === hostel.lng);
    const vani = tacke.filter((t) => !uZgradi.includes(t));
    // Veliko krajev v ožjem centru: krogci so malo manjši, da se manj prekrivajo.
    const velicina = vani.length > 12 ? 0.82 : 1;

    const slike = new Map<string, string>([[HOSTEL, krug("home", "#ea580c", HOSTEL_PROMJER)]]);
    for (const t of vani) slike.set(kljuc(t), krug(t.znak, t.boja, PROMJER));

    Promise.all(
      [...slike].map(async ([ime, svg]) => {
        if (mapa.hasImage(ime)) return;
        const img = new Image();
        img.src = `data:image/svg+xml,${encodeURIComponent(svg)}`;
        await img.decode();
        if (!prekinuto && !mapa.hasImage(ime)) mapa.addImage(ime, img, { pixelRatio: GUSTOCA });
      })
    ).then(() => {
      if (prekinuto) return;
      const tacka = (lat: number, lng: number, properties: Record<string, string | number>) => ({
        type: "Feature" as const,
        geometry: { type: "Point" as const, coordinates: [lng, lat] },
        properties,
      });
      (mapa.getSource(IZVOR) as GeoJSONSource).setData({
        type: "FeatureCollection",
        features: [
          tacka(hostel.lat, hostel.lng, { id: HOSTEL, ime: natpisHostela, boja: "#c2410c", slika: HOSTEL, velicina: 1, odmak: odmak(HOSTEL_PROMJER, 1), red: 0, visina: 999 }),
          ...vani.map((t, i) => tacka(t.lat, t.lng, { id: t.id, ime: t.ime, boja: "#1c1917", slika: kljuc(t), velicina, odmak: odmak(PROMJER, velicina), red: i + 1, visina: vani.length - i })),
        ],
      });
    });

    const naKlik = ({ point: { x, y } }: MapMouseEvent) => {
      // Krogec je manjši od prsta: če ni zadet naravnost, velja najbližja okolica.
      const pogodak =
        mapa.queryRenderedFeatures([x, y], { layers: SLOJEVI })[0] ??
        mapa.queryRenderedFeatures([[x - 9, y - 9], [x + 9, y + 9]], { layers: SLOJEVI })[0];
      const id = pogodak?.properties.id as string | undefined;
      onIzbor(id === HOSTEL ? (uZgradi[0]?.id ?? HOSTEL) : (id ?? null));
    };
    const ruka = () => void (mapa.getCanvas().style.cursor = "pointer");
    const strelica = () => void (mapa.getCanvas().style.cursor = "");
    mapa.on("click", naKlik);
    mapa.on("mouseenter", SLOJEVI, ruka);
    mapa.on("mouseleave", SLOJEVI, strelica);

    return () => {
      prekinuto = true;
      // Ob odhodu s strani je zemljevid lahko že odstranjen; takrat je to brez učinka.
      mapa.off("click", naKlik);
      mapa.off("mouseenter", SLOJEVI, ruka);
      mapa.off("mouseleave", SLOJEVI, strelica);
    };
  }, [mapa, tacke, hostel, natpisHostela, onIzbor]);

  // 3. Pogled: izbran kraj skupaj s hostlom, brez izbire pa vsi kraji.
  useEffect(() => {
    if (!mapa?.style) return;
    const t = tacke.find((x) => x.id === izabrano);
    const izbor = izabrano === HOSTEL ? { ...hostel, ime: natpisHostela } : t;

    // Izbran krogec je večji in na vrhu; njegovo ime je že v oblačku.
    const jeIzbran = ["==", ["get", "id"], izbor ? izabrano : ""] as ExpressionSpecification;
    mapa.setLayoutProperty("mjesta-krug", "icon-size", ["*", ["get", "velicina"], ["case", jeIzbran, 1.3, 1]]);
    mapa.setLayoutProperty("mjesta-krug", "symbol-sort-key", ["case", jeIzbran, 1000, ["get", "visina"]]);
    mapa.setFilter("mjesta-ime", ["!", jeIzbran]);

    const oblacek = oblacekRef.current;
    if (izbor) oblacek?.setLngLat([izbor.lng, izbor.lat]).setText(izbor.ime).addTo(mapa);
    else oblacek?.remove();

    const uPogledu = izbor ? [izbor] : sve ? tacke.filter((x) => !x.daleko) : tacke;
    const lng = [hostel.lng, ...uPogledu.map((x) => x.lng)];
    const lat = [hostel.lat, ...uPogledu.map((x) => x.lat)];
    mapa.fitBounds(
      [
        [Math.min(...lng), Math.min(...lat)],
        [Math.max(...lng), Math.max(...lat)],
      ],
      {
        // Zgoraj prostor za gumb Nazaj (in oblaček), spodaj za rob seznama in navedbo virov.
        padding: { top: izbor ? 128 : 84, bottom: 62, left: izbor ? 56 : 40, right: 72 },
        maxZoom: 16.5,
        duration: mirno() ? 0 : 650,
      }
    );
  }, [mapa, tacke, sve, izabrano, hostel, natpisHostela]);

  return <div ref={okvir} className={nema ? s.mapaNema : s.mapa} role="region" aria-label={natpisMape} />;
}

/**
 * MapLibre 5.24 ima vgrajen starejši tiny-sdf z napačnim predznakom levega
 * roba: črki "j" odreže kljukico (Ljubljana, Čevljarski). Različica 2.3 to
 * popravi, zato jo podtaknemo. Notranja lastnost knjižnice — če je v novi
 * različici ni več, se ne zgodi nič; takrat preveri "j" in to odstrani.
 */
function popraviSlova(m: MMapa, TinySDF: unknown) {
  const g = (m as unknown as { style?: { glyphManager?: { constructor: { TinySDF?: unknown } } } }).style?.glyphManager;
  if (g?.constructor.TinySDF) g.constructor.TinySDF = TinySDF;
}

const mirno = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/** Razdalja imena od središča (v em). Manjša od tega trči ob lasten krogec in ime izgine. */
const odmak = (promjer: number, velicina: number) => (((promjer + SJENA) / 2) * velicina + 3) / PISMO;
const kljuc = (t: TackaMape) => `${t.znak}${t.boja}`;

/** Krogec z belim robom, mehko senco in ikono, kot SVG. */
function krug(znak: ImeZnaka, boja: string, promjer: number): string {
  const rub = promjer + SJENA;
  const c = rub / 2;
  const r = promjer / 2;
  const ikona = promjer * 0.56;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${rub * GUSTOCA}" height="${rub * GUSTOCA}" viewBox="0 0 ${rub} ${rub}">
<circle cx="${c}" cy="${c + 1.6}" r="${r + 1.6}" fill="#1c1917" opacity="0.08"/><circle cx="${c}" cy="${c + 1}" r="${r + 0.6}" fill="#1c1917" opacity="0.14"/>
<circle cx="${c}" cy="${c}" r="${r}" fill="#fff"/><circle cx="${c}" cy="${c}" r="${r - 2.2}" fill="${boja}"/>
<svg x="${c - ikona / 2}" y="${c - ikona / 2}" width="${ikona}" height="${ikona}" viewBox="0 0 24 24" fill="none" stroke="#fff" color="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${IKONE[znak]}</svg></svg>`;
}
