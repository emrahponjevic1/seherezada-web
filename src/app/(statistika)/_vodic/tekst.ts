import type { LocaleCode } from "@/data/site";
import type { Mjesto, Prevod } from "./mjesta";

// Napisi vmesnika na /hostel. Imena krajev in opisi so v mjesta.ts.

export const IME_HOSTELA = "Šeherezada Rooms";

export const POZDRAV: Prevod = {
  sl: "Dobrodošli! Tapnite, kaj potrebujete.",
  en: "Welcome! Tap what you need.",
  de: "Willkommen! Tippen Sie an, was Sie brauchen.",
  it: "Benvenuti! Toccate ciò che vi serve.",
  bs: "Dobro došli! Dodirnite šta vam treba.",
  tr: "Hoş geldiniz! İhtiyacınız olana dokunun.",
};

export const NAZAD: Prevod = { sl: "Nazaj", en: "Back", de: "Zurück", it: "Indietro", bs: "Nazad", tr: "Geri" };

export const NAVIGACIJA: Prevod = {
  sl: "Navigacija",
  en: "Directions",
  de: "Navigation",
  it: "Indicazioni",
  bs: "Navigacija",
  tr: "Yol tarifi",
};

export const TAPNI: Prevod = {
  sl: "Tapnite kraj, da ga vidite na zemljevidu.",
  en: "Tap a place to see it on the map.",
  de: "Tippen Sie auf einen Ort, um ihn auf der Karte zu sehen.",
  it: "Toccate un luogo per vederlo sulla mappa.",
  bs: "Dodirnite mjesto da ga vidite na mapi.",
  tr: "Haritada görmek için bir yere dokunun.",
};

export const TAPNI_PUT: Prevod = {
  sl: "Tapnite kraj in pokazali vam bomo pot.",
  en: "Tap a place to see how to get there.",
  de: "Tippen Sie auf einen Ort, um den Weg zu sehen.",
  it: "Toccate un luogo per vedere come arrivarci.",
  bs: "Dodirnite mjesto i vidjet ćete kako do tamo.",
  tr: "Nasıl gidileceğini görmek için bir yere dokunun.",
};

export const UZIVO: Prevod = {
  sl: "Avtobus in vlak v živo",
  en: "Live bus and train times",
  de: "Bus und Bahn live",
  it: "Autobus e treni in tempo reale",
  bs: "Autobus i voz uživo",
  tr: "Canlı otobüs ve tren saatleri",
};

export const RED_VOZNJE: Prevod = {
  sl: "Vozni red in karte",
  en: "Timetable & tickets",
  de: "Fahrplan & Tickets",
  it: "Orari e biglietti",
  bs: "Red vožnje i karte",
  tr: "Tarife ve bilet",
};

export const AUTOM: Prevod = { sl: "Z avtom", en: "By car", de: "Mit dem Auto", it: "In auto", bs: "Autom", tr: "Araçla" };
export const PJESKE: Prevod = {
  sl: "Navigacija peš",
  en: "Walking directions",
  de: "Navigation zu Fuß",
  it: "Indicazioni a piedi",
  bs: "Navigacija pješke",
  tr: "Yürüyüş tarifi",
};

export const SVE: Prevod = { sl: "Vse", en: "All", de: "Alle", it: "Tutti", bs: "Sve", tr: "Tümü" };

export const GLADNI: Prevod = {
  sl: "Lačni? Tu smo, v vaši stavbi.",
  en: "Hungry? We are right in your building.",
  de: "Hunger? Wir sind direkt in Ihrem Haus.",
  it: "Fame? Siamo proprio nel vostro edificio.",
  bs: "Gladni? Tu smo, u vašoj zgradi.",
  tr: "Acıktınız mı? Hemen binanızdayız.",
};

export const POGLEDAJ_MENI: Prevod = {
  sl: "Poglej meni",
  en: "See the menu",
  de: "Speisekarte ansehen",
  it: "Vedi il menu",
  bs: "Pogledaj meni",
  tr: "Menüye bak",
};

export const DO_HOSTELA: Prevod = {
  sl: "Pot do hostla",
  en: "Take me to the hostel",
  de: "Weg zum Hostel",
  it: "Portami all'ostello",
  bs: "Vodi me do hostela",
  tr: "Hostele götür",
};

export const HITNO: Prevod = { sl: "Nujna pomoč", en: "Emergency", de: "Notruf", it: "Emergenza", bs: "Hitna pomoć", tr: "Acil durum" };

export const VI_STE_TU: Prevod = {
  sl: "Vaš hostel",
  en: "Your hostel",
  de: "Ihr Hostel",
  it: "Il vostro ostello",
  bs: "Vaš hostel",
  tr: "Hosteliniz",
};

export const MAPA: Prevod = { sl: "Zemljevid", en: "Map", de: "Karte", it: "Mappa", bs: "Mapa", tr: "Harita" };

const U_ZGRADI: Prevod = {
  sl: "V vaši stavbi",
  en: "In your building",
  de: "In Ihrem Haus",
  it: "Nel vostro edificio",
  bs: "U vašoj zgradi",
  tr: "Binanızda",
};

const HODA: Prevod = { sl: "min peš", en: "min walk", de: "Min. zu Fuß", it: "min a piedi", bs: "min pješke", tr: "dk yürüyüş" };
const VOZNJA: Prevod = { sl: "min z avtom", en: "min by car", de: "Min. mit dem Auto", it: "min in auto", bs: "min autom", tr: "dk araçla" };

const BUSOM: Prevod = { sl: "Avtobus", en: "Bus", de: "Bus", it: "Autobus", bs: "Autobus", tr: "Otobüs" };

/** "5 min peš", "Avtobus 2 h · 72 min z avtom" ali "V vaši stavbi". */
export function udaljenost(m: Mjesto, jezik: LocaleCode): string {
  if (m.voznja !== undefined) {
    const auto = `${m.voznja} ${VOZNJA[jezik]}`;
    return m.busom ? `${BUSOM[jezik]} ${m.busom} · ${auto}` : auto;
  }
  if (m.hoda === undefined) return "";
  return m.hoda === 0 ? U_ZGRADI[jezik] : `${m.hoda} ${HODA[jezik]}`;
}
