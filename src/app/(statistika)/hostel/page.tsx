import Image from "next/image";
import Link from "next/link";
import { headers } from "next/headers";
import { LOCALES } from "@/data/site";
import { LOCATIONS } from "@/data/locations";
import { localizedUrl } from "@/i18n/urls";
import ZnackaUzivo from "@/app/(statistika)/_linkovi/ZnackaUzivo";
import { jezikGosta } from "@/app/(statistika)/_linkovi/tekst";
import { bojaCss } from "@/app/(statistika)/_vodic/boje";
import { HOSTEL_GEO, KATEGORIJE, navigacija } from "@/app/(statistika)/_vodic/mjesta";
import { PRAVILA_NASLOV, PRAVILA_PODNASLOV } from "@/app/(statistika)/_vodic/pravila";
import { DO_HOSTELA, GLADNI, HITNO, IME_HOSTELA, POGLEDAJ_MENI, POZDRAV } from "@/app/(statistika)/_vodic/tekst";
import Znak from "@/app/(statistika)/_vodic/Znak";
import s from "@/app/(statistika)/_vodic/Pocetna.module.css";

// Prva stran vodnika: ploščice vodijo v kategorije (_vodic/mjesta.ts) in na
// hišni red (_vodic/pravila.ts). Kartica restavracije kaže živ delovni čas.

type Props = { searchParams: Promise<{ jezik?: string }> };

const LOKAL = LOCATIONS.find((l) => l.id === "trubarjeva")!;

export default async function HostelPage({ searchParams }: Props) {
  const [{ jezik: trazeni }, zaglavlja] = await Promise.all([searchParams, headers()]);
  const jezik = jezikGosta(zaglavlja.get("accept-language"), trazeni, "en");

  const plocice = [
    ...KATEGORIJE.map((k) => ({ slug: k.slug, znak: k.znak, boja: k.boja, naslov: k.naslov, podnaslov: k.podnaslov })),
    { slug: "stay", znak: "clipboard-list", boja: "tamna", naslov: PRAVILA_NASLOV, podnaslov: PRAVILA_PODNASLOV } as const,
  ];

  return (
    <main className={s.telo} lang={jezik}>
      <header className={s.glava}>
        <Image className={s.slika} src="/images/seherezada-blog-tromostovje.jpg" alt="" fill preload sizes="100vw" />
        <div className={s.traka}>
          <Image src="/images/seherezada-logo-bijeli.png" alt="Šeherezada" width={709} height={709} sizes="72px" loading="eager" className={s.logo} />
          <nav className={s.jezici} aria-label="Language">
            {LOCALES.map((l) => (
              <a key={l.code} href={`/hostel?jezik=${l.code}`} hrefLang={l.code} title={l.name} className={s.jezik} aria-current={l.code === jezik ? "true" : undefined}>
                {l.short}
              </a>
            ))}
          </nav>
        </div>
        <div className={s.pozdrav}>
          <h1 className={s.naslov}>{IME_HOSTELA}</h1>
          <p className={s.uvod}>{POZDRAV[jezik]}</p>
        </div>
      </header>

      <div className={s.list}>
        <div className={s.sredina}>
          <a className={s.lokal} href={localizedUrl("/meni", jezik)}>
            <span className={s.lokalTekst}>
              <ZnackaUzivo hours={LOKAL.hours} jezik={jezik} />
              <span className={s.lokalNaslov}>{GLADNI[jezik]}</span>
              <span className={s.lokalMeni}>{POGLEDAJ_MENI[jezik]}</span>
            </span>
            <span className={s.lokalSlika}>
              <Image src="/images/seherezada-hero-doner-kebab.avif" alt="" fill loading="eager" sizes="(min-width: 700px) 260px, 42vw" />
            </span>
          </a>

          <ul className={s.plocice}>
            {plocice.map((p) => (
              <li key={p.slug}>
                <Link className={s.plocica} style={bojaCss(p.boja)} href={`/hostel/${p.slug}?jezik=${jezik}`}>
                  <span className={s.plocicaNaslov}>{p.naslov[jezik]}</span>
                  <span className={s.plocicaOpis}>{p.podnaslov[jezik]}</span>
                  <span className={s.plocicaZnak}>
                    <Znak ime={p.znak} velicina={30} debljina={1.7} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className={s.brzo}>
            <a className={s.brzoGumb} href={navigacija({ geo: HOSTEL_GEO })}>
              <Znak ime="home" />
              {DO_HOSTELA[jezik]}
            </a>
            <a className={`${s.brzoGumb} ${s.hitno}`} href="tel:112">
              <Znak ime="phone" />
              {HITNO[jezik]} 112
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
