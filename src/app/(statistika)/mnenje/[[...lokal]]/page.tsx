import type { Metadata } from "next";
import { headers } from "next/headers";
import Image from "next/image";
import { LOCALES, SITE_NAME, type LocaleCode } from "@/data/site";
import { LOCATIONS } from "@/data/locations";
import { pathnames } from "@/i18n/routing";
import { jezikGosta } from "@/app/(statistika)/_linkovi/tekst";
import Obrazac from "@/app/(statistika)/_poruke/Obrazac";
import { UI, tekstZa } from "@/app/(statistika)/_poruke/tekst";
import p from "@/app/(statistika)/_poruke/Poruke.module.css";

// ---------------------------------------------------------------------------
// SPOROČILO GOSTA VODSTVU
//
//   /mnenje/trubarjeva   sporočilo dobi oznako lokala
//   /mnenje              brez oznake lokala
//
// Neznan lokal v naslovu ni napaka: gost, ki želi nekaj povedati, mora vedno
// dobiti obrazec, ne strani 404.
// ---------------------------------------------------------------------------

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ lokal?: string[] }>;
  searchParams: Promise<{ jezik?: string }>;
};

async function jezikZahteve(searchParams: Props["searchParams"]): Promise<LocaleCode> {
  const [{ jezik }, zaglavlja] = await Promise.all([searchParams, headers()]);
  return jezikGosta(zaglavlja.get("accept-language"), jezik);
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  return { title: `${UI.naslov[await jezikZahteve(searchParams)]} — ${SITE_NAME}` };
}

export default async function MnenjePage({ params, searchParams }: Props) {
  const [{ lokal }, jezik] = await Promise.all([params, jezikZahteve(searchParams)]);
  const lokacija = LOCATIONS.find((l) => l.id === lokal?.[0]);
  const osnova = lokacija ? `/mnenje/${lokacija.id}` : "/mnenje";
  const t = tekstZa(jezik);
  const predpona = LOCALES.find((l) => l.code === jezik)?.prefix ?? "";

  return (
    <main className={p.sekcija} lang={jezik}>
      <div className={p.uski}>
        <nav className={p.jezici} aria-label="Jezik">
          {LOCALES.map((l) => (
            <a
              key={l.code}
              href={`${osnova}?jezik=${l.code}`}
              hrefLang={l.code}
              className={`${p.jezik} ${l.code === jezik ? p.jezikAktivan : ""}`}
              aria-current={l.code === jezik ? "true" : undefined}
            >
              {l.short}
            </a>
          ))}
        </nav>

        <div className={p.lokal}>
          <Image src="/images/seherezada-znak.png" alt="" width={52} height={52} className={p.znak} priority />
          <span className={p.lokalTekst}>
            <b>{lokacija?.name ?? SITE_NAME}</b>
            {lokacija && `${lokacija.street}, ${lokacija.city}`}
          </span>
        </div>

        <h1 className={p.naslov}>{t.naslov}</h1>
        <p className={p.uvod}>{t.uvod}</p>

        <Obrazac
          lokacija={lokacija?.id ?? ""}
          jezik={jezik}
          t={t}
          politika={`${predpona}${pathnames["/politika-zasebnosti"][jezik]}`}
        />
      </div>
    </main>
  );
}
