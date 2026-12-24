import type { LocaleCode } from "@/data/site";
import type { Prevod } from "./mjesta";

// ---------------------------------------------------------------------------
// POT PO KORAKIH — JAVNI PREVOZ OD HOSTLA
//
// Tu je samo tisto, kar se redko spremeni: s čim, od kod in približno koliko
// časa. URE ODHODOV IN CEN NAMENOMA NI — zanje sta dva gumba, ki kažeta vedno
// svež podatek:
//   v živo      Google Zemljevidi sestavijo LPP + medkrajevni bus + vlak
//   vozni red   uradna stran avtobusne postaje, s peronom in nakupom karte
//
// Preverjeno 24. 12. 2026:
//   linije na postajališču Zmajski most   data.lpp.si
//   prevozniki in trajanja                ap-ljubljana.si (vozni red za 28. 12.)
//                                         in Google Zemljevidi
//   Divača – jame peš, 4 km, 50 min       park-skocjanske-jame.si
//   Postojna – jama peš / lokalni bus     postojnska-jama.eu
//   Bus Postojnska jama – Predjama takrat ni vozil (postojnska-jama.eu).
// ---------------------------------------------------------------------------

export type VrstaKoraka = "hoda" | "bus" | "voz" | "taxi";

export interface Korak {
  vrsta: VrstaKoraka;
  tekst: Prevod;
  detalj?: Prevod;
}

export interface Put {
  koraci: Korak[];
  /** Vrstice so izbira (različne linije), ne zaporedje — brez vezne črte. */
  izbor?: boolean;
  /**
   * Cilj za gumb "v živo". `ime` se izpiše na gumbu, kadar javni prevoz ne
   * pelje do kraja samega, ampak do bližnjega mesta.
   */
  uzivo?: { lat: number; lng: number; ime?: string };
  /** Številka postaje na ap-ljubljana.si. */
  redVoznje?: number;
}

/** Postajališče na tržnični strani mostu; od tu gredo linije proti postaji in centru. */
export const LPP_ZMAJSKI = { lat: 46.05141, lng: 14.51072 };

const DO_AUTOBUSKE: Korak = {
  vrsta: "hoda",
  tekst: {
    sl: "Do avtobusne postaje, 12 min peš",
    en: "To the bus station, 12 min on foot",
    de: "Zum Busbahnhof, 12 Min. zu Fuß",
    it: "Fino all'autostazione, 12 min a piedi",
    bs: "Do autobuske stanice, 12 min pješke",
    tr: "Otogara kadar yürüyerek 12 dk",
  },
  detalj: {
    sl: "Ali LPP: postajališče Zmajski most (čez most), linije 68, 69, 78 in 82, vožnja 3 min",
    en: "Or by city bus (LPP): stop Zmajski most, across the bridge, lines 68, 69, 78 and 82, 3 min ride",
    de: "Oder mit dem Stadtbus (LPP): Haltestelle Zmajski most, über die Brücke, Linien 68, 69, 78 und 82, 3 Min. Fahrt",
    it: "Oppure in autobus (LPP): fermata Zmajski most, oltre il ponte, linee 68, 69, 78 e 82, 3 min",
    bs: "Ili LPP: stanica Zmajski most (preko mosta), linije 68, 69, 78 i 82, vožnja 3 min",
    tr: "Veya şehir otobüsü (LPP): köprünün karşısındaki Zmajski most durağı, 68, 69, 78 ve 82 numaralı hatlar, 3 dk",
  },
};

const DO_POSTOJNE: Korak = {
  vrsta: "bus",
  tekst: {
    sl: "Arriva ali Nomago do Postojne, približno 1 h",
    en: "Arriva or Nomago bus to Postojna, about 1 h",
    de: "Arriva oder Nomago nach Postojna, etwa 1 Std.",
    it: "Autobus Arriva o Nomago per Postumia, circa 1 h",
    bs: "Arriva ili Nomago do Postojne, oko 1 h",
    tr: "Arriva veya Nomago ile Postojna'ya, yaklaşık 1 sa",
  },
  detalj: {
    sl: "Do Postojne pelje tudi vlak z železniške postaje",
    en: "Trains to Postojna run from the train station too",
    de: "Auch Züge fahren vom Bahnhof nach Postojna",
    it: "Ci sono anche treni dalla stazione ferroviaria",
    bs: "Do Postojne ide i voz sa željezničke stanice",
    tr: "Tren istasyonundan Postojna'ya tren de var",
  },
};

export const PUTEVI = {
  avtobusna: {
    koraci: [DO_AUTOBUSKE],
    uzivo: { lat: 46.05803, lng: 14.51469 },
  },

  lpp: {
    izbor: true,
    koraci: [
      {
        vrsta: "bus",
        tekst: {
          sl: "Liniji 13 in 20 (ob koncih tedna 20Z): Bavarski dvor (center), 2 postaji",
          en: "Lines 13 and 20 (weekends 20Z): Bavarski dvor (centre), 2 stops",
          de: "Linien 13 und 20 (am Wochenende 20Z): Bavarski dvor (Zentrum), 2 Haltestellen",
          it: "Linee 13 e 20 (nel weekend 20Z): Bavarski dvor (centro), 2 fermate",
          bs: "Linije 13 i 20 (vikendom 20Z): Bavarski dvor (centar), 2 stanice",
          tr: "13 ve 20 (hafta sonu 20Z) numaralı hatlar: Bavarski dvor (merkez), 2 durak",
        },
      },
      {
        vrsta: "bus",
        tekst: {
          sl: "Linije 68, 69, 78 in 82: avtobusna postaja, 1 postaja",
          en: "Lines 68, 69, 78 and 82: bus station, 1 stop",
          de: "Linien 68, 69, 78 und 82: Busbahnhof, 1 Haltestelle",
          it: "Linee 68, 69, 78 e 82: autostazione, 1 fermata",
          bs: "Linije 68, 69, 78 i 82: autobuska stanica, 1 stanica",
          tr: "68, 69, 78 ve 82 numaralı hatlar: otogar, 1 durak",
        },
      },
    ],
  },

  letalisce: {
    koraci: [
      DO_AUTOBUSKE,
      {
        vrsta: "bus",
        tekst: {
          sl: "Arriva do letališča, 30 do 60 min",
          en: "Arriva bus to the airport, 30 to 60 min",
          de: "Arriva-Bus zum Flughafen, 30 bis 60 Min.",
          it: "Autobus Arriva per l'aeroporto, da 30 a 60 min",
          bs: "Arriva do aerodroma, 30 do 60 min",
          tr: "Arriva ile havalimanına, 30–60 dk",
        },
        detalj: {
          sl: "Ob delavnikih približno vsako uro ali pogosteje. Ob vikendih preverite dan prej",
          en: "On weekdays about hourly or more often. At weekends, check the day before",
          de: "Werktags etwa stündlich oder öfter. Am Wochenende am Vortag prüfen",
          it: "Nei giorni feriali circa ogni ora o più spesso. Nel weekend controllate il giorno prima",
          bs: "Radnim danom otprilike svaki sat ili češće. Vikendom provjerite dan ranije",
          tr: "Hafta içi yaklaşık saatte bir veya daha sık. Hafta sonu bir gün önceden kontrol edin",
        },
      },
    ],
    uzivo: { lat: 46.2315, lng: 14.4545 },
    redVoznje: 4991,
  },

  bled: {
    koraci: [
      DO_AUTOBUSKE,
      {
        vrsta: "bus",
        tekst: {
          sl: "Arriva do Bleda, 1 h do 1 h 25 min",
          en: "Arriva bus to Bled, 1 h to 1 h 25 min",
          de: "Arriva-Bus nach Bled, 1 Std. bis 1 Std. 25 Min.",
          it: "Autobus Arriva per Bled, da 1 h a 1 h 25 min",
          bs: "Arriva do Bleda, 1 h do 1 h 25 min",
          tr: "Arriva ile Bled'e, 1 sa – 1 sa 25 dk",
        },
        detalj: {
          sl: "Ob delavnikih približno dvakrat na uro",
          en: "On weekdays about twice an hour",
          de: "Werktags etwa zweimal pro Stunde",
          it: "Nei giorni feriali circa due volte all'ora",
          bs: "Radnim danom otprilike dva puta na sat",
          tr: "Hafta içi saatte yaklaşık iki kez",
        },
      },
    ],
    uzivo: { lat: 46.36833, lng: 14.11458 },
    redVoznje: 734,
  },

  bohinj: {
    koraci: [
      DO_AUTOBUSKE,
      {
        vrsta: "bus",
        tekst: {
          sl: "Arriva do postaje Ribčev Laz ob jezeru, približno 2 h",
          en: "Arriva bus to Ribčev Laz by the lake, about 2 h",
          de: "Arriva-Bus nach Ribčev Laz am See, etwa 2 Std.",
          it: "Autobus Arriva per Ribčev Laz, sul lago, circa 2 h",
          bs: "Arriva do stanice Ribčev Laz kod jezera, oko 2 h",
          tr: "Arriva ile göl kıyısındaki Ribčev Laz'a, yaklaşık 2 sa",
        },
        detalj: {
          sl: "Ob delavnikih približno vsako uro, pelje tudi skozi Bled",
          en: "On weekdays about once an hour, also via Bled",
          de: "Werktags etwa stündlich, auch über Bled",
          it: "Nei giorni feriali circa ogni ora, passa anche da Bled",
          bs: "Radnim danom otprilike svaki sat, ide i kroz Bled",
          tr: "Hafta içi yaklaşık saatte bir, Bled üzerinden de geçer",
        },
      },
    ],
    uzivo: { lat: 46.27663, lng: 13.88882 },
    redVoznje: 4531,
  },

  postojna: {
    koraci: [
      DO_AUTOBUSKE,
      DO_POSTOJNE,
      {
        vrsta: "hoda",
        tekst: {
          sl: "Od postaje do jame, približno 25 min peš",
          en: "From the station to the cave, about 25 min on foot",
          de: "Vom Bahnhof zur Höhle, etwa 25 Min. zu Fuß",
          it: "Dalla stazione alla grotta, circa 25 min a piedi",
          bs: "Od stanice do jame, oko 25 min pješke",
          tr: "İstasyondan mağaraya yürüyerek yaklaşık 25 dk",
        },
        detalj: {
          sl: "Med postajo in jamo vozi tudi lokalni avtobus",
          en: "A local bus also runs between the station and the cave",
          de: "Zwischen Bahnhof und Höhle fährt auch ein Ortsbus",
          it: "Tra la stazione e la grotta c'è anche un autobus locale",
          bs: "Između stanice i jame vozi i lokalni autobus",
          tr: "İstasyon ile mağara arasında yerel otobüs de var",
        },
      },
    ],
    uzivo: { lat: 45.78271, lng: 14.20386 },
    redVoznje: 4469,
  },

  predjama: {
    koraci: [
      DO_AUTOBUSKE,
      DO_POSTOJNE,
      {
        vrsta: "taxi",
        tekst: {
          sl: "Iz Postojne s taksijem, grad je 9 km od jame",
          en: "Taxi from Postojna, the castle is 9 km from the cave",
          de: "Taxi ab Postojna, die Burg liegt 9 km von der Höhle",
          it: "Taxi da Postumia, il castello è a 9 km dalla grotta",
          bs: "Od Postojne taksijem, dvorac je 9 km od jame",
          tr: "Postojna'dan taksi, kale mağaraya 9 km uzaklıkta",
        },
        detalj: {
          sl: "Ne računajte na avtobus do gradu. Taksi uredijo na blagajni Postojnske jame",
          en: "Don't count on a bus to the castle. The Postojna Cave ticket office can arrange a taxi",
          de: "Rechnen Sie nicht mit einem Bus zur Burg. Die Kasse der Höhle von Postojna kann ein Taxi rufen",
          it: "Non contate su un autobus per il castello. La biglietteria delle Grotte di Postumia può chiamare un taxi",
          bs: "Ne računajte na autobus do dvorca. Taksi mogu pozvati na blagajni Postojnske jame",
          tr: "Kaleye otobüs olacağına güvenmeyin. Postojna Mağarası gişesi taksi ayarlayabilir",
        },
      },
    ],
    uzivo: { lat: 45.77356, lng: 14.21127, ime: "Postojna" },
    redVoznje: 4469,
  },

  skocjan: {
    koraci: [
      DO_AUTOBUSKE,
      {
        vrsta: "voz",
        tekst: {
          sl: "Avtobus ali vlak do Divače, 1 h 30 min do 2 h",
          en: "Bus or train to Divača, 1 h 30 min to 2 h",
          de: "Bus oder Zug nach Divača, 1,5 bis 2 Std.",
          it: "Autobus o treno per Divača, da 1 h 30 min a 2 h",
          bs: "Autobus ili voz do Divače, 1 h 30 min do 2 h",
          tr: "Divača'ya otobüs veya tren, 1,5 – 2 sa",
        },
        detalj: {
          sl: "Le nekaj avtobusov na dan, zato poglejte tudi vlake",
          en: "Only a few buses a day, so check the trains too",
          de: "Nur wenige Busse am Tag, sehen Sie auch die Züge an",
          it: "Pochi autobus al giorno, controllate anche i treni",
          bs: "Samo nekoliko autobusa dnevno, zato pogledajte i vozove",
          tr: "Günde sadece birkaç otobüs var, trenlere de bakın",
        },
      },
      {
        vrsta: "hoda",
        tekst: {
          sl: "Od železniške postaje Divača po označeni poti, 4 km, približno 50 min",
          en: "From Divača train station along a marked path, 4 km, about 50 min",
          de: "Vom Bahnhof Divača auf markiertem Weg, 4 km, etwa 50 Min.",
          it: "Dalla stazione di Divača lungo un sentiero segnalato, 4 km, circa 50 min",
          bs: "Od željezničke stanice Divača označenom stazom, 4 km, oko 50 min",
          tr: "Divača tren istasyonundan işaretli yoldan 4 km, yaklaşık 50 dk",
        },
        detalj: {
          sl: "Ali s taksijem",
          en: "Or by taxi",
          de: "Oder mit dem Taxi",
          it: "Oppure in taxi",
          bs: "Ili taksijem",
          tr: "Veya taksiyle",
        },
      },
    ],
    uzivo: { lat: 45.68135, lng: 13.96548, ime: "Divača" },
    redVoznje: 3831,
  },

  piran: {
    koraci: [
      DO_AUTOBUSKE,
      {
        vrsta: "bus",
        tekst: {
          sl: "Arriva do Pirana, malo več kot 2 h",
          en: "Arriva bus to Piran, just over 2 h",
          de: "Arriva-Bus nach Piran, gut 2 Std.",
          it: "Autobus Arriva per Pirano, poco più di 2 h",
          bs: "Arriva do Pirana, malo više od 2 h",
          tr: "Arriva ile Piran'a, 2 saatten biraz fazla",
        },
        detalj: {
          sl: "Le nekaj neposrednih na dan. Pred odhodom preverite tudi povratek",
          en: "Only a few direct buses a day. Check your return before you leave",
          de: "Nur wenige direkte Busse am Tag. Prüfen Sie vorher auch die Rückfahrt",
          it: "Pochi autobus diretti al giorno. Prima di partire controllate anche il ritorno",
          bs: "Samo nekoliko direktnih dnevno. Prije polaska provjerite i povratak",
          tr: "Günde sadece birkaç direkt sefer var. Yola çıkmadan dönüşü de kontrol edin",
        },
      },
    ],
    uzivo: { lat: 45.52853, lng: 13.56842 },
    redVoznje: 4416,
  },
} satisfies Record<string, Put>;

/** Uradni vozni red ljubljanske avtobusne postaje za današnji dan. Stran je v sl in en. */
export function redVoznjeUrl(postaja: number, jezik: LocaleCode): string {
  const pot = jezik === "sl" || jezik === "bs" ? "vozni-red" : "en/timetable";
  return `https://www.ap-ljubljana.si/${pot}?departure=3622&destination=${postaja}`;
}
