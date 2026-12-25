import { baza } from "@/app/(statistika)/_qr/baza";

export interface PorukaRed {
  id: number;
  vrijeme: Date;
  lokacija: string;
  jezik: string;
  ocjena: number | null;
  tekst: string;
  kontakt: string;
}

/** Toliko najnovejših pokaže plošča; starejša ostanejo v bazi do roka hrambe. */
export const NAJVEC_NA_STRANICI = 300;

/** Sporočila, najnovejše prvo. */
export async function porukeGostiju(): Promise<PorukaRed[]> {
  return baza()<PorukaRed[]>`
    select id::int as id, vrijeme, lokacija, jezik, ocjena::int as ocjena, tekst, kontakt
    from poruke_gostiju
    order by vrijeme desc, id desc
    limit ${NAJVEC_NA_STRANICI}`;
}

/** Skupno število in povprečna ocena vseh sporočil. */
export async function sazetakPoruka(): Promise<{ ukupno: number; prosjek: number | null }> {
  const [r] = await baza()<{ ukupno: number; prosjek: number | null }[]>`
    select count(*)::int as ukupno, avg(ocjena)::float8 as prosjek from poruke_gostiju`;
  return r;
}
