import type { Prevod } from "./mjesta";
import type { ImeZnaka } from "./ikone";
import type { Boja } from "./boje";

// ---------------------------------------------------------------------------
// HIŠNI RED — /hostel/stay
//
// Vir je oglas "Šeherezada Rooms" na Bookingu (prebrano 24. 12. 2026). Če se
// pravila tam spremenijo, jih je treba popraviti tudi tu: gost je rezerviral
// po Bookingu, zato stran ne sme trditi nič drugega.
//
// GESLA ZA WI-FI TU NI in ga ne dodajaj: stran je javna.
// ---------------------------------------------------------------------------

export const PRAVILA_NASLOV: Prevod = {
  sl: "Hišni red",
  en: "House rules",
  de: "Hausregeln",
  it: "Regole della casa",
  bs: "Pravila smještaja",
  tr: "Konaklama kuralları",
};

export const PRAVILA_PODNASLOV: Prevod = {
  sl: "Prihod, odhod, nočni mir",
  en: "Check-in, check-out, quiet hours",
  de: "Check-in, Check-out, Nachtruhe",
  it: "Check-in, check-out, orario di silenzio",
  bs: "Dolazak, odlazak, noćni mir",
  tr: "Giriş, çıkış, sessiz saatler",
};

export const PRAVILA_UVOD: Prevod = {
  sl: "Nekaj kratkih pravil, da se vsi dobro naspijo.",
  en: "A few short rules, so everyone sleeps well.",
  de: "Ein paar kurze Regeln, damit alle gut schlafen.",
  it: "Poche regole, così tutti dormono bene.",
  bs: "Nekoliko kratkih pravila, da se svi dobro naspavaju.",
  tr: "Herkes rahat uyusun diye birkaç kısa kural.",
};

export const VREMENA: { znak: ImeZnaka; naziv: Prevod; vrijeme: Prevod }[] = [
  {
    znak: "login-2",
    naziv: { sl: "Prihod", en: "Check-in", de: "Check-in", it: "Check-in", bs: "Dolazak", tr: "Giriş" },
    vrijeme: { sl: "14:00 – 22:00", en: "14:00 – 22:00", de: "14:00 – 22:00", it: "14:00 – 22:00", bs: "14:00 – 22:00", tr: "14:00 – 22:00" },
  },
  {
    znak: "logout-2",
    naziv: { sl: "Odhod", en: "Check-out", de: "Check-out", it: "Check-out", bs: "Odlazak", tr: "Çıkış" },
    vrijeme: { sl: "do 10:00", en: "by 10:00", de: "bis 10:00", it: "entro le 10:00", bs: "do 10:00", tr: "en geç 10:00" },
  },
];

export const PRAVILA: { znak: ImeZnaka; boja: Boja; naslov: Prevod; opis?: Prevod }[] = [
  {
    znak: "moon",
    boja: "tamna",
    naslov: { sl: "Nočni mir 22:00 – 07:00", en: "Quiet hours 22:00 – 07:00", de: "Nachtruhe 22:00 – 07:00", it: "Silenzio 22:00 – 07:00", bs: "Noćni mir 22:00 – 07:00", tr: "Sessiz saatler 22:00 – 07:00" },
    opis: {
      sl: "Prosimo, bodite tihi tudi na hodniku.",
      en: "Please keep it down in the hallway too.",
      de: "Bitte auch im Flur leise sein.",
      it: "Per favore, silenzio anche in corridoio.",
      bs: "Molimo tišinu i na hodniku.",
      tr: "Lütfen koridorda da sessiz olun.",
    },
  },
  {
    znak: "smoking-no",
    boja: "bordo",
    naslov: { sl: "Kajenje ni dovoljeno", en: "No smoking", de: "Rauchen verboten", it: "Vietato fumare", bs: "Pušenje nije dozvoljeno", tr: "Sigara içilmez" },
  },
  {
    znak: "confetti-off",
    boja: "bordo",
    naslov: { sl: "Brez zabav in dogodkov", en: "No parties or events", de: "Keine Partys oder Veranstaltungen", it: "Niente feste o eventi", bs: "Bez zabava i proslava", tr: "Parti ve etkinlik yapılmaz" },
  },
  {
    znak: "paw-off",
    boja: "bordo",
    naslov: { sl: "Hišni ljubljenčki niso dovoljeni", en: "No pets", de: "Keine Haustiere", it: "Animali non ammessi", bs: "Kućni ljubimci nisu dozvoljeni", tr: "Evcil hayvan kabul edilmez" },
  },
  {
    znak: "baby-carriage",
    boja: "zelena",
    naslov: { sl: "Otroci so dobrodošli", en: "Children are welcome", de: "Kinder sind willkommen", it: "I bambini sono i benvenuti", bs: "Djeca su dobrodošla", tr: "Çocuklar memnuniyetle karşılanır" },
    opis: {
      sl: "Otroških in dodatnih ležišč nimamo.",
      en: "We have no cots or extra beds.",
      de: "Kinder- und Zustellbetten gibt es nicht.",
      it: "Non abbiamo culle né letti aggiuntivi.",
      bs: "Dječijih kreveta i dodatnih ležajeva nemamo.",
      tr: "Bebek karyolası ve ek yatak yoktur.",
    },
  },
  {
    znak: "wifi",
    boja: "zelena",
    naslov: { sl: "Brezplačen Wi-Fi", en: "Free Wi-Fi", de: "Kostenloses WLAN", it: "Wi-Fi gratuito", bs: "Besplatan Wi-Fi", tr: "Ücretsiz Wi-Fi" },
  },
];

export const ADRESA_NASLOV: Prevod = {
  sl: "Naslov za taksi",
  en: "Address for the taxi",
  de: "Adresse fürs Taxi",
  it: "Indirizzo per il taxi",
  bs: "Adresa za taksi",
  tr: "Taksi için adres",
};
