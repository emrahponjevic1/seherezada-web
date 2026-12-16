// ---------------------------------------------------------------------------
// ODPRTA DELOVNA MESTA — EDINI VIR
//
// ===========================================================================
//  KAKO DODAM OGLAS?
//
//  1. Kopiraj cel blok med /* ZAČETEK PREDLOGE */ in /* KONEC PREDLOGE */
//  2. Prilepi ga med oglate oklepaje OPEN_POSITIONS spodaj
//  3. Zamenjaj besedilo. Vsa polja so obvezna, razen `pay`.
//  4. Shrani. Oglas se takoj pojavi na strani /zaposlitev.
//
//  KAKO ODSTRANIM OGLAS?
//  Izbriši njegov blok. Če ne ostane noben, stran sama pokaže sporočilo,
//  da trenutno ni odprtih mest, in povabi k oddaji ponudbe.
//
//  SLUG = del naslova strani
//  slug: "zar-mojster"  ->  seherezada.net/zaposlitev/zar-mojster
//  Male črke in vezaji, brez šumnikov. Ko je oglas javen, ga ne spreminjaj.
//
//  POZOR — `pay` (plača):
//  Piši ga samo, če je znesek res dogovorjen. Izmišljena plača v oglasu je
//  zavajajoča za kandidata. Če ni določena, polje preprosto izpusti.
// ===========================================================================
//
// Prejšnja različica strani je vsebovala tri izmišljene oglase z izmišljenimi
// plačami. Odstranjeni so. Spodaj je samo to, kar zares iščemo.
// ---------------------------------------------------------------------------

import type { LocaleCode } from "./site";

/** Besedila oglasa, ki se razlikujejo po jezikih. */
type JobTexts = Pick<
  JobPosition,
  | "slug"
  | "badge"
  | "title"
  | "pay"
  | "location"
  | "type"
  | "desc"
  | "metaDesc"
  | "tasks"
  | "requirements"
  | "perks"
  | "deadlineText"
>;

export interface JobPosition {
  /** Del naslova strani: /zaposlitev/<slug>. Male črke in vezaji, brez šumnikov. */
  slug: string;
  /** Majhna oznaka nad naslovom, npr. "Kuhinja • Žar" */
  badge: string;
  /** Naziv delovnega mesta */
  title: string;
  /** Plača — IZPUSTI, če ni dogovorjena. Nikoli ne ugibaj zneska. */
  pay?: string;
  /** npr. "Ljubljana, Trubarjeva 31" */
  location: string;
  /** npr. "Polni delovni čas" ali "Študentsko delo" */
  type: string;
  /** Dva do trije stavki o delu */
  desc: string;
  /** Ena ali dve vrstici (do 155 znakov) za Google in deljenje povezave. */
  metaDesc: string;
  /** Kaj bo oseba delala */
  tasks: string[];
  /**
   * Kaj pričakujemo. ZDR-1 (25. člen) zahteva, da objava vsebuje pogoje za
   * delo in rok za prijavo najmanj treh delovnih dni — zato to ni okras.
   */
  requirements: string[];
  /** Kaj ponujamo */
  perks: string[];
  /** Koliko ljudi iščemo. */
  openings: number;
  /**
   * Oblike dela za Google (schema.org): FULL_TIME, PART_TIME, CONTRACTOR …
   * Naštej samo tiste, ki so napisane tudi v `type`.
   */
  employmentTypes: string[];
  /** Datum objave, oblika YYYY-MM-DD. */
  datePosted: string;
  /**
   * Do kdaj oglas velja, oblika YYYY-MM-DD.
   * Google to ZAHTEVA — brez tega pretečeni oglasi ostanejo v iskalniku.
   */
  validThrough: string;
  /** Besedilo namesto "Oglas velja do: <datum>", npr. "do zasedbe delovnih mest". */
  deadlineText?: string;
  /** Slika, ki se pokaže ob deljenju povezave. Brez nje velja splošna slika strani. */
  shareImage?: { src: string; width: number; height: number };
  /**
   * Prevodi oglasa. Jezik, ki ga tu ni, pokaže slovensko besedilo, njegova
   * stran pa je skrita pred Googlom, da ne bi videl več enakih strani.
   * Ko spremeniš slovenski oglas, popravi tudi prevod.
   */
  translations?: Partial<Record<LocaleCode, JobTexts>>;
}

/*  ZAČETEK PREDLOGE — kopiraj od tu

  {
    slug: "zar-mojster",
    badge: "Kuhinja • Žar",
    title: "Žar mojster",
    pay: "po dogovoru",
    location: "Ljubljana, Trubarjeva 31",
    type: "Polni delovni čas",
    datePosted: "2026-09-01",
    validThrough: "2026-12-01",
    desc: "Na kratko opiši delo — kaj oseba dela in v kakšni ekipi.",
    metaDesc: "Kratek povzetek oglasa za Google, do 155 znakov.",
    tasks: [
      "Prva naloga",
      "Druga naloga",
      "Tretja naloga",
    ],
    requirements: [
      "Prvi pogoj",
      "Drugi pogoj",
    ],
    openings: 1,
    employmentTypes: ["FULL_TIME"],
    perks: [
      "Kaj ponujamo — na primer topel obrok med izmeno",
      "Redno mesečno izplačilo",
    ],
  },

    KONEC PREDLOGE — kopiraj do tu  */

export const OPEN_POSITIONS: JobPosition[] = [
  // Nov oglas dodaj tako, da sem prilepiš predlogo zgoraj. Ko rok mine ali
  // sta mesti zasedeni, blok izbriši.
  {
    slug: "delo-v-kuhinji-in-strezbi",
    badge: "Iščemo 5 oseb",
    title: "Delo v kuhinji in strežbi (m/ž)",
    pay: "po dogovoru",
    location: "Ljubljana, center",
    type: "Polni ali polovični delovni čas, študentsko delo ali s.p.",
    datePosted: "2026-12-13",
    validThrough: "2027-03-31",
    deadlineText: "Oglas velja do zasedbe delovnih mest, najkasneje do 31. marca 2027",
    shareImage: { src: "/images/zaposlitev/iscemo-5-oseb.jpg", width: 1731, height: 909 },
    desc: "V Šeherezadi pripravljamo halal kebab, jufke, falafel in pizze, lepinje pa pečemo sveže. V ekipo vabimo pet oseb, ki rade delajo z ljudmi in s hrano. Izkušnje niso pogoj: v delo vas uvedemo in vas naučimo vsega, kar potrebujete. Delate lahko s polnim ali polovičnim delovnim časom, prek študentskega servisa ali prek s.p. Ob prijavi napišite, kaj vam ustreza. Prijave sprejemamo do zasedbe delovnih mest, najkasneje do 31. marca 2027. Veselimo se vaše prijave!",
    metaDesc: "Iščemo 5 oseb za kuhinjo in strežbo v središču Ljubljane. Izkušnje niso pogoj, vsega vas naučimo. Tudi študentsko delo ali s.p.",
    tasks: [
      "Priprava hrane: kebab, falafel, pizze in druge jedi z našega menija",
      "Prijazna postrežba: sprejem naročil, pomoč gostom pri izbiri in delo na blagajni",
      "Naročila za s seboj: priprava naročil za prevzem in dostavo",
      "Red in čistoča: skrb za urejeno kuhinjo, pult in prostor za goste",
    ],
    requirements: [
      "Veselje do dela z ljudmi in s hrano, zanesljivost in točnost",
      "Izkušnje in predznanje niso pogoj: v delo vas uvedemo in naučimo vsega",
      "Osnovno znanje slovenščine za pogovor z gosti. Če govorite slovensko, angleščina ni pogoj, je pa dodatna prednost",
      "Vozniško dovoljenje je zaželeno, ni pa pogoj",
      "Pripravljenost na delo v izmenah, tudi zvečer in ob koncih tedna",
      "Končana osnovna šola",
    ],
    perks: [
      "Stimulativno plačilo",
      "Če še nimate vizuma ali dovoljenja za delo v Sloveniji, vam ga uredimo mi",
      "Uvajanje od prvega dne: delo vas naučimo korak za korakom",
      "Oblika dela po vaši izbiri: polni ali polovični delovni čas, študentsko delo ali s.p.",
      "Malica v našem lokalu",
      "Prijetno delovno okolje in spoštljiv odnos",
      "Delo v lokalu z dolgo tradicijo, v samem središču Ljubljane",
    ],
    openings: 5,
    employmentTypes: ["FULL_TIME", "PART_TIME", "CONTRACTOR"],
    translations: {
      en: {
        slug: "kitchen-and-counter-staff",
        badge: "5 people wanted",
        title: "Kitchen and counter staff (m/f)",
        pay: "to be agreed",
        location: "Ljubljana, city centre",
        type: "Full-time or part-time, student work or self-employed (s.p.)",
        deadlineText: "Open until the positions are filled, 31 March 2027 at the latest",
        desc: "At Šeherezada we make halal kebab, yufka wraps, falafel and pizza, and we bake our flatbread fresh. We are looking for five people who enjoy working with guests and with food. No experience needed: we will train you and teach you everything you need to know. You can work full-time, part-time, through a student employment agency or as self-employed (s.p.). When you apply, tell us which option suits you. We accept applications until the positions are filled, 31 March 2027 at the latest. We look forward to hearing from you!",
        metaDesc: "We are hiring five people for kitchen and counter work in central Ljubljana. No experience needed, we teach you everything. Student work or s.p. too.",
        tasks: [
          "Food preparation: kebab, falafel, pizza and other dishes from our menu",
          "Friendly service: taking orders, helping guests choose and working at the till",
          "Takeaway: preparing orders for pick-up and delivery",
          "Clean and tidy: looking after the kitchen, counter and guest area",
        ],
        requirements: [
          "You enjoy working with people and food, and you are reliable and punctual",
          "No experience or prior knowledge needed: we will train you and teach you everything",
          "Basic Slovenian for talking to guests. If you speak Slovenian, English is not required, but it's a plus",
          "A driving licence is welcome but not required",
          "Willingness to work in shifts, including evenings and weekends",
          "Completed primary school",
        ],
        perks: [
          "Performance-based pay",
          "If you don't have a visa or work permit for Slovenia yet, we will arrange it for you",
          "Training from day one: we teach you the job step by step",
          "You choose how you work: full-time, part-time, student work or self-employed (s.p.)",
          "A staff meal at our restaurant",
          "A pleasant workplace where everyone is treated with respect",
          "Work at a place with a long tradition, right in the centre of Ljubljana",
        ],
      },
    },
  },
];

/** Ali imamo trenutno odprto vsaj eno mesto? */
export const HAS_OPEN_POSITIONS = OPEN_POSITIONS.length > 0;

/** Jeziki, v katerih je oglas zares napisan. Slovenščina je vedno med njimi. */
export function jezikiOglasa(job: JobPosition): LocaleCode[] {
  return ["sl", ...(Object.keys(job.translations ?? {}) as LocaleCode[])];
}

/** Oglas v izbranem jeziku; brez prevoda ostane slovenski. */
export function oglasVJeziku(job: JobPosition, locale: string): JobPosition {
  return { ...job, ...job.translations?.[locale as LocaleCode] };
}

/**
 * Slug oglasa v vsakem jeziku. Jezik brez prevoda ima slovenskega, ker je
 * tam tudi besedilo slovensko.
 */
export function slugOglasa(job: JobPosition, locale: string): string {
  return oglasVJeziku(job, locale).slug;
}

/** Vsi slugi oglasa, ne glede na jezik. */
export function vsiSlugiOglasa(job: JobPosition): string[] {
  return [...new Set(jezikiOglasa(job).map((j) => slugOglasa(job, j)))];
}

/**
 * Slovenski izvirnik oglasa po slugu v KATEREMKOLI jeziku. Besedilo za
 * prikaz vrne oglasVJeziku().
 */
export function jobBySlug(slug: string): JobPosition | undefined {
  return OPEN_POSITIONS.find((j) => vsiSlugiOglasa(j).includes(slug));
}
