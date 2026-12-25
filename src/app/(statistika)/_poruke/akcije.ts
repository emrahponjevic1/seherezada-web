"use server";

import { DEFAULT_LOCALE, LOCALE_CODES } from "@/data/site";
import { LOCATIONS } from "@/data/locations";
import { baza, imaBazu } from "@/app/(statistika)/_qr/baza";
import { NAJVEC_KONTAKT, NAJVEC_TEKST } from "./granice";
import { pripraviPorukeTabelu } from "./shema";

// ---------------------------------------------------------------------------
// ODDAJA SPOROČILA GOSTA
//
// Akcija je javno dosegljiva točka, zato vsak podatek preveri sama. Shrani se
// samo: čas, lokal, jezik, ocena, besedilo in kontakt, če ga je gost vpisal.
// ---------------------------------------------------------------------------

/**
 * Zavora proti zasipanju: toliko sporočil na uro sprejmemo SKUPAJ. Štetje po
 * gostu bi zahtevalo shranjevanje IP naslova, tega pa ne želimo. Pravih
 * sporočil je nekaj na dan, zato meje nihče ne bo opazil.
 */
const NAJVEC_NA_SAT = 60;

export type Rezultat = { ok: true } | { ok: false; greska: "prazno" | "server" };

/** Obreže in odstrani ničelni znak, ki ga Postgres v besedilu ne sprejme. */
function ocisti(v: unknown, najvec: number): string {
  return typeof v === "string" ? v.replaceAll("\u0000", "").trim().slice(0, najvec) : "";
}

export async function posaljiPoruku(ulaz: {
  lokacija: string;
  jezik: string;
  ocjena: number | null;
  tekst: string;
  kontakt: string;
  zamka: string;
}): Promise<Rezultat> {
  // Skrito polje, ki ga človek ne vidi in ne izpolni. Robot ga izpolni —
  // rečemo mu "hvala" in ničesar ne shranimo, da ne poskuša drugače.
  if (ulaz?.zamka) return { ok: true };

  const ocjena = [1, 2, 3, 4, 5].includes(ulaz?.ocjena as number) ? ulaz.ocjena : null;
  const tekst = ocisti(ulaz?.tekst, NAJVEC_TEKST);
  const kontakt = ocisti(ulaz?.kontakt, NAJVEC_KONTAKT);
  if (ocjena === null && !tekst) return { ok: false, greska: "prazno" };

  const lokacija = LOCATIONS.some((l) => l.id === ulaz.lokacija) ? ulaz.lokacija : "";
  const jezik = (LOCALE_CODES as readonly string[]).includes(ulaz.jezik) ? ulaz.jezik : DEFAULT_LOCALE.code;

  if (!imaBazu()) return { ok: false, greska: "server" };
  try {
    await pripraviPorukeTabelu();
    const sql = baza();
    const [{ zadnjiSat }] = await sql<{ zadnjiSat: number }[]>`
      select count(*)::int as "zadnjiSat" from poruke_gostiju where vrijeme > now() - interval '1 hour'`;
    if (zadnjiSat >= NAJVEC_NA_SAT) {
      console.error("PORUKE: previše poruka u zadnjem satu, odbijam");
      return { ok: false, greska: "server" };
    }
    await sql`
      insert into poruke_gostiju (lokacija, jezik, ocjena, tekst, kontakt)
      values (${lokacija}, ${jezik}, ${ocjena}, ${tekst}, ${kontakt})`;
    return { ok: true };
  } catch (e) {
    console.error("PORUKE: poruka nije spremljena", e);
    return { ok: false, greska: "server" };
  }
}
