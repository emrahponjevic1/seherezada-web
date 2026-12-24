import type { Kategorija, Prevod } from "./mjesta";

// ---------------------------------------------------------------------------
// PARKIRANJE — del vodnika za goste hostla (_vodic/mjesta.ts)
//
// Edina kategorija s cenami, zato je v opombi izpisan mesec, ko so bile
// preverjene. OB VSAKI SPREMEMBI CEN popravi tudi mesec v `napomena`.
//
// Preverjeno 24. 12. 2026:
//   mestna parkirišča, Rog, Kongresni trg, Kozolec, P+R
//       uradni cenik LPT, velja od 22. 10. 2026 (lpt.si/datoteke/cenik-za-parkiranje)
//   Kapitelj, Trdinova, Šentpeter, Meksiko
//       ceniki BOE Parking z dne 1. 9. 2026 (parkiraj.si); Šentpeter in Meksiko
//       imata ponoči (22–6) nižjo urno ceno, najvišja za 24 ur je enaka
//   linije iz P+R   data.lpp.si in vozni redi na lpp.si (20 vozi ob delavnikih,
//                   20Z ob koncih tedna; 1 ob nedeljah kot 1B)
//
// Namenoma izpuščeno: garaža Komenskega (uradne cene ni nikjer, gostje pišejo o
// težavah pri izhodu) in Krekov trg (samo mesečni najem).
//
// Koordinate so UVOZI za avto (OpenStreetMap, upravljavci garaž), ne vhodi za
// pešce. Imena so taka, kot pišejo na tablah, zato niso prevedena.
// ---------------------------------------------------------------------------

/** Isti stavek v vseh jezikih, sestavljen iz delov. */
const spoji = (...dijelovi: Prevod[]): Prevod => {
  const j = (k: keyof Prevod) => dijelovi.map((d) => d[k]).join(". ");
  return { sl: j("sl"), en: j("en"), de: j("de"), it: j("it"), bs: j("bs"), tr: j("tr") };
};

const isto = (t: string): Prevod => ({ sl: t, en: t, de: t, it: t, bs: t, tr: t });

const ulaz = (ulica: string): Prevod => ({
  sl: `Uvoz: ${ulica}`,
  en: `Entrance: ${ulica}`,
  de: `Einfahrt: ${ulica}`,
  it: `Ingresso: ${ulica}`,
  bs: `Ulaz: ${ulica}`,
  tr: `Giriş: ${ulica}`,
});

const brojMjesta = (n: number): Prevod => ({
  sl: `${n} mest`,
  en: `${n} spaces`,
  de: `${n} Plätze`,
  it: `${n} posti`,
  bs: `${n} mjesta`,
  tr: `${n} araçlık`,
});

/** Mestno parkirišče; `sat` je cena na uro v obeh zapisih. */
const cijenaParkiralista = (sat: string, satEn: string): Prevod => ({
  sl: `${sat} € na uro, noč (22–6) 2 €`,
  en: `€${satEn} an hour, night (22–6) €2`,
  de: `${sat} € pro Stunde, Nacht (22–6 Uhr) 2 €`,
  it: `${sat} € all'ora, notte (22–6) 2 €`,
  bs: `${sat} € na sat, noć (22–6) 2 €`,
  tr: `Saati ${sat} €, gece (22–6) 2 €`,
});

/** Mestne garaže (LPT). */
const CIJENA_LPT: Prevod = {
  sl: "2 € na uro, po 3 urah 3 €, noč (0–6) 4 €",
  en: "€2 an hour, after 3 hours €3, night (0–6) €4",
  de: "2 € pro Stunde, nach 3 Stunden 3 €, Nacht (0–6 Uhr) 4 €",
  it: "2 € all'ora, dopo 3 ore 3 €, notte (0–6) 4 €",
  bs: "2 € na sat, poslije 3 sata 3 €, noć (0–6) 4 €",
  tr: "Saati 2 €, 3 saatten sonra 3 €, gece (0–6) 4 €",
};

/** Zasebne garaže (BOE Parking). */
const CIJENA_BOE: Prevod = {
  sl: "Prva ura 2,30 €, nato 2,70 €, 24 ur 35 €",
  en: "First hour €2.30, then €2.70, 24 hours €35",
  de: "Erste Stunde 2,30 €, danach 2,70 €, 24 Stunden 35 €",
  it: "Prima ora 2,30 €, poi 2,70 €, 24 ore 35 €",
  bs: "Prvi sat 2,30 €, dalje 2,70 €, 24 sata 35 €",
  tr: "İlk saat 2,30 €, sonra 2,70 €, 24 saat 35 €",
};

/** P+R z neposredno linijo do Zmajskega mosta, pred hostel. */
const busDoMosta = (linija: Prevod): Prevod => ({
  sl: `Avtobus ${linija.sl} vozi do Zmajskega mostu, 2 min od hostla`,
  en: `Bus ${linija.en} goes to Zmajski most (Dragon Bridge), 2 min from the hostel`,
  de: `Bus ${linija.de} fährt bis Zmajski most (Drachenbrücke), 2 Min. vom Hostel`,
  it: `L'autobus ${linija.it} arriva a Zmajski most (Ponte dei Draghi), a 2 min dall'ostello`,
  bs: `Autobus ${linija.bs} vozi do Zmajskog mosta, 2 min od hostela`,
  tr: `${linija.tr} numaralı otobüs Zmajski most (Ejderha Köprüsü) durağına gider, hostele 2 dk`,
});

/** P+R z linijo do centra (Ajdovščina), od tam 8 minut peš. */
const busDoCentra = (linija: Prevod): Prevod => ({
  sl: `Avtobus ${linija.sl} do postaje Ajdovščina, nato 8 min peš`,
  en: `Bus ${linija.en} to the stop Ajdovščina, then 8 min on foot`,
  de: `Bus ${linija.de} bis Ajdovščina, dann 8 Min. zu Fuß`,
  it: `Autobus ${linija.it} fino ad Ajdovščina, poi 8 min a piedi`,
  bs: `Autobus ${linija.bs} do stanice Ajdovščina, pa 8 min pješke`,
  tr: `${linija.tr} numaralı otobüsle Ajdovščina durağı, sonra 8 dk yürüyüş`,
});

const VISE_DANA: Prevod = {
  sl: "Za več dni: 5 € na dan, največ 7 dni",
  en: "For several days: €5 a day, up to 7 days",
  de: "Für mehrere Tage: 5 € pro Tag, höchstens 7 Tage",
  it: "Per più giorni: 5 € al giorno, massimo 7 giorni",
  bs: "Za više dana: 5 € na dan, najviše 7 dana",
  tr: "Birkaç gün için: günlüğü 5 €, en fazla 7 gün",
};

export const PARKING: Kategorija = {
  slug: "parking",
  znak: "parking",
  boja: "tamna",
  naslov: { sl: "Parkiranje", en: "Parking", de: "Parken", it: "Parcheggi", bs: "Parking", tr: "Otopark" },
  podnaslov: {
    sl: "Parkirišča, garaže, P+R",
    en: "Car parks, garages, P+R",
    de: "Parkplätze, Parkhäuser, P+R",
    it: "Parcheggi, garage, P+R",
    bs: "Parkirališta, garaže, P+R",
    tr: "Açık ve kapalı otopark, P+R",
  },
  napomena: {
    sl: "Ostanete čez noč? Najcenejši je P+R na robu mesta: 1,50 € za 24 ur, z dvema vozovnicama za avtobus. Cene so iz decembra 2026.",
    en: "Staying overnight? The cheapest is P+R on the edge of the city: €1.50 for 24 hours, with two bus tickets. Prices from December 2026.",
    de: "Bleiben Sie über Nacht? Am günstigsten ist P+R am Stadtrand: 1,50 € für 24 Stunden, mit zwei Busfahrkarten. Preise vom Dezember 2026.",
    it: "Restate per la notte? Il più economico è il P+R ai margini della città: 1,50 € per 24 ore, con due biglietti dell'autobus. Prezzi di dicembre 2026.",
    bs: "Ostajete preko noći? Najjeftiniji je P+R na rubu grada: 1,50 € za 24 sata, s dvije karte za autobus. Cijene su iz decembra 2026.",
    tr: "Gece kalıyor musunuz? En ucuzu şehrin kenarındaki P+R: 24 saat 1,50 €, iki otobüs biletiyle. Fiyatlar Aralık 2026'dan.",
  },
  grupe: [
    { id: "javno", znak: "parking", boja: "zelena", naziv: { sl: "Parkirišča", en: "Car parks", de: "Parkplätze", it: "Parcheggi", bs: "Parkirališta", tr: "Açık otoparklar" } },
    { id: "garaza", znak: "car-garage", boja: "tamna", naziv: { sl: "Garaže", en: "Garages", de: "Parkhäuser", it: "Garage", bs: "Garaže", tr: "Kapalı otoparklar" } },
    { id: "pr", znak: "bus", boja: "jantar", naziv: isto("P+R") },
  ],
  mjesta: [
    {
      id: "p-emona",
      grupa: "javno",
      ime: "Sanatorij Emona",
      opis: spoji(isto("Kolodvorska ulica"), brojMjesta(25), cijenaParkiralista("1,50", "1.50")),
      geo: { lat: 46.05373, lng: 14.50853 },
      hoda: 4,
      autom: true,
    },
    {
      id: "p-metelkova",
      grupa: "javno",
      ime: "Metelkova",
      opis: spoji(isto("Metelkova ulica"), brojMjesta(89), cijenaParkiralista("1,50", "1.50")),
      geo: { lat: 46.05725, lng: 14.5163 },
      hoda: 12,
      autom: true,
    },
    {
      id: "p-tivoli",
      grupa: "javno",
      ime: "Tivoli I",
      opis: spoji(isto("Celovška cesta"), brojMjesta(352), cijenaParkiralista("1", "1")),
      geo: { lat: 46.05653, lng: 14.50049 },
      hoda: 14,
      autom: true,
    },
    {
      id: "g-kapitelj",
      grupa: "garaza",
      ime: "Kapitelj",
      opis: spoji(ulaz("Poljanski nasip"), CIJENA_BOE),
      geo: { lat: 46.05164, lng: 14.51145 },
      hoda: 3,
      autom: true,
    },
    {
      id: "g-rog",
      grupa: "garaza",
      ime: "Rog",
      opis: spoji(ulaz("Rozmanova ulica"), CIJENA_LPT),
      geo: { lat: 46.05115, lng: 14.51603 },
      hoda: 8,
      autom: true,
    },
    {
      id: "g-trdinova",
      grupa: "garaza",
      ime: "Trdinova",
      opis: spoji(ulaz("Trdinova ulica"), CIJENA_BOE),
      geo: { lat: 46.05555, lng: 14.50724 },
      hoda: 8,
      autom: true,
    },
    {
      id: "g-kongresni",
      grupa: "garaza",
      ime: "Kongresni trg",
      opis: spoji(ulaz("Slovenska cesta"), CIJENA_LPT),
      geo: { lat: 46.04966, lng: 14.50272 },
      hoda: 10,
      autom: true,
    },
    {
      id: "g-sentpeter",
      grupa: "garaza",
      ime: "Šentpeter",
      opis: spoji(isto("Zaloška cesta 1"), CIJENA_BOE),
      geo: { lat: 46.05276, lng: 14.51983 },
      hoda: 11,
      autom: true,
    },
    {
      id: "g-kozolec",
      grupa: "garaza",
      ime: "Kozolec",
      opis: spoji(ulaz("Dvořakova ulica"), CIJENA_LPT),
      geo: { lat: 46.05686, lng: 14.50482 },
      hoda: 11,
      autom: true,
    },
    {
      id: "g-meksiko",
      grupa: "garaza",
      ime: "Meksiko",
      opis: spoji(isto("Njegoševa cesta 8"), CIJENA_BOE),
      geo: { lat: 46.05516, lng: 14.51923 },
      hoda: 13,
      autom: true,
    },
    {
      id: "pr-stozice",
      grupa: "pr",
      ime: "P+R Stožice",
      opis: spoji(
        { sl: "Sever mesta", en: "North of the city", de: "Im Norden der Stadt", it: "Nord della città", bs: "Sjever grada", tr: "Şehrin kuzeyi" },
        busDoMosta(isto("13"))
      ),
      geo: { lat: 46.0805, lng: 14.52368 },
      voznja: 9,
      daleko: true,
    },
    {
      id: "pr-studenec",
      grupa: "pr",
      ime: "P+R Studenec",
      opis: spoji(
        { sl: "Vzhod mesta", en: "East of the city", de: "Im Osten der Stadt", it: "Est della città", bs: "Istok grada", tr: "Şehrin doğusu" },
        busDoMosta({ sl: "20 (ob koncih tedna 20Z)", en: "20 (weekends 20Z)", de: "20 (am Wochenende 20Z)", it: "20 (nel weekend 20Z)", bs: "20 (vikendom 20Z)", tr: "20 (hafta sonu 20Z)" })
      ),
      geo: { lat: 46.05422, lng: 14.56816 },
      voznja: 9,
      daleko: true,
    },
    {
      id: "pr-barje",
      grupa: "pr",
      ime: "P+R Barje",
      opis: spoji(
        { sl: "Jug mesta", en: "South of the city", de: "Im Süden der Stadt", it: "Sud della città", bs: "Jug grada", tr: "Şehrin güneyi" },
        busDoCentra(isto("9")),
        VISE_DANA
      ),
      geo: { lat: 46.02694, lng: 14.49995 },
      voznja: 7,
      daleko: true,
    },
    {
      id: "pr-dolgi-most",
      grupa: "pr",
      ime: "P+R Dolgi most",
      opis: spoji(
        { sl: "Iz Italije in s Primorske", en: "Coming from Italy and the coast", de: "Aus Italien und von der Küste", it: "Arrivando dall'Italia e dalla costa", bs: "Iz Italije i s mora", tr: "İtalya ve sahil yönünden" },
        busDoCentra(isto("6")),
        VISE_DANA
      ),
      geo: { lat: 46.03665, lng: 14.4636 },
      voznja: 9,
      daleko: true,
    },
    {
      id: "pr-stanezice",
      grupa: "pr",
      ime: "P+R Stanežiče",
      opis: spoji(
        { sl: "Z Bleda in iz Avstrije", en: "Coming from Bled and Austria", de: "Von Bled und aus Österreich", it: "Arrivando da Bled e dall'Austria", bs: "S Bleda i iz Austrije", tr: "Bled ve Avusturya yönünden" },
        busDoCentra({ sl: "1 (ob nedeljah 1B)", en: "1 (Sundays 1B)", de: "1 (sonntags 1B)", it: "1 (la domenica 1B)", bs: "1 (nedjeljom 1B)", tr: "1 (pazar günleri 1B)" }),
        VISE_DANA
      ),
      geo: { lat: 46.10733, lng: 14.44779 },
      voznja: 12,
      daleko: true,
    },
  ],
};
