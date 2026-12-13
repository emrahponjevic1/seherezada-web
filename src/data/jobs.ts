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
    badge: "Iščemo 2 osebi",
    title: "Delo v kuhinji in strežbi (m/ž)",
    pay: "po dogovoru",
    location: "Ljubljana, center",
    type: "Polni ali polovični delovni čas, študentsko delo ali s.p.",
    datePosted: "2026-12-13",
    validThrough: "2027-01-05",
    desc: "V Šeherezadi v središču Ljubljane pripravljamo halal kebab, jufke, falafel in pizze. V ekipo vabimo dve osebi, ki radi delata z ljudmi in s hrano. Delate lahko s polnim ali polovičnim delovnim časom, prek študentskega servisa ali prek s.p. Ob prijavi napišite, katera oblika vam ustreza. Prijave sprejemamo do 5. januarja 2027.",
    metaDesc: "Iščemo dve osebi za delo v kuhinji in strežbi v središču Ljubljane. Polni ali polovični delovni čas, študentsko delo ali s.p.",
    tasks: [
      "Priprava kebaba, falafla, pizz in drugih jedi z menija",
      "Sprejem naročil, strežba gostov in delo na blagajni",
      "Priprava naročil za prevzem in dostavo",
      "Skrb za čistočo kuhinje, pulta in prostora za goste",
    ],
    requirements: [
      "Končana osnovna šola",
      "Osnovno znanje slovenščine za pogovor z gosti, znanje angleščine je dodatna prednost",
      "Pripravljenost na delo v izmenah, tudi zvečer in ob koncih tedna",
      "Zanesljivost, točnost in spoštljiv odnos do gostov in ekipe",
      "Dovoljenje za delo v Sloveniji, če ga potrebujete",
    ],
    perks: [
      "Oblika dela po vaši izbiri: polni ali polovični delovni čas, študentsko delo ali s.p.",
      "Izkušnje so prednost, niso pa pogoj. Delo vas naučimo",
      "Malica v našem lokalu",
    ],
    openings: 2,
    employmentTypes: ["FULL_TIME", "PART_TIME", "CONTRACTOR"],
    translations: {
      en: {
        slug: "kitchen-and-counter-staff",
        badge: "2 people wanted",
        title: "Kitchen and counter staff (m/f)",
        pay: "to be agreed",
        location: "Ljubljana, city centre",
        type: "Full-time or part-time, student work or self-employed (s.p.)",
        desc: "At Šeherezada in the centre of Ljubljana we make halal kebab, yufka wraps, falafel and pizza. We are looking for two people who enjoy working with guests and with food. You can work full-time, part-time, through a student employment agency or as self-employed (s.p.). When you apply, tell us which option suits you. We accept applications until 5 January 2027.",
        metaDesc: "We are hiring two people for kitchen and counter work in the centre of Ljubljana. Full-time, part-time, student work or self-employed (s.p.).",
        tasks: [
          "Preparing kebab, falafel, pizza and other dishes from our menu",
          "Taking orders, serving guests and working at the till",
          "Preparing orders for pick-up and delivery",
          "Keeping the kitchen, counter and guest area clean",
        ],
        requirements: [
          "Completed primary school",
          "Basic Slovenian for talking to guests; English is an advantage",
          "Willingness to work in shifts, including evenings and weekends",
          "Reliability, punctuality and respect for guests and the team",
          "A work permit for Slovenia, if you need one",
        ],
        perks: [
          "You choose how you work: full-time, part-time, student work or self-employed (s.p.)",
          "Experience is welcome but not required. We will teach you the job",
          "A staff meal at our restaurant",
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
