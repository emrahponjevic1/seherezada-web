import type { Metadata } from "next";
import { headers } from "next/headers";
import { jezikGosta } from "@/app/(statistika)/_linkovi/tekst";
import { bojaCss } from "@/app/(statistika)/_vodic/boje";
import { HOSTEL_GEO, navigacija } from "@/app/(statistika)/_vodic/mjesta";
import Nazad from "@/app/(statistika)/_vodic/Nazad";
import { ADRESA_NASLOV, PRAVILA, PRAVILA_NASLOV, PRAVILA_UVOD, VREMENA } from "@/app/(statistika)/_vodic/pravila";
import { DO_HOSTELA, IME_HOSTELA } from "@/app/(statistika)/_vodic/tekst";
import Znak from "@/app/(statistika)/_vodic/Znak";
import s from "@/app/(statistika)/_vodic/Pocetna.module.css";

type Props = { searchParams: Promise<{ jezik?: string }> };

async function jezikStrane({ searchParams }: Props) {
  const [{ jezik }, zaglavlja] = await Promise.all([searchParams, headers()]);
  return jezikGosta(zaglavlja.get("accept-language"), jezik, "en");
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  return { title: `${PRAVILA_NASLOV[await jezikStrane(props)]} · ${IME_HOSTELA}` };
}

export default async function PravilaPage(props: Props) {
  const jezik = await jezikStrane(props);

  return (
    <main className={`${s.telo} ${s.pravila}`} lang={jezik}>
      <div className={s.uska}>
        <Nazad jezik={jezik} className={s.nazad} />
        <h1 className={s.praviloNaslov}>{PRAVILA_NASLOV[jezik]}</h1>
        <p className={s.praviloUvod}>{PRAVILA_UVOD[jezik]}</p>

        <dl className={s.vremena}>
          {VREMENA.map((v) => (
            <div key={v.znak} className={s.vrijeme}>
              <dt>
                <Znak ime={v.znak} />
                {v.naziv[jezik]}
              </dt>
              <dd>{v.vrijeme[jezik]}</dd>
            </div>
          ))}
        </dl>

        <ul className={s.popis}>
          {PRAVILA.map((p) => (
            <li key={p.znak} className={s.stavka}>
              <span className={s.stavkaZnak} style={bojaCss(p.boja)}>
                <Znak ime={p.znak} velicina={22} />
              </span>
              <span>
                <b>{p.naslov[jezik]}</b>
                {p.opis && <span className={s.stavkaOpis}>{p.opis[jezik]}</span>}
              </span>
            </li>
          ))}
        </ul>

        <section className={s.adresa}>
          <h2>{ADRESA_NASLOV[jezik]}</h2>
          <p translate="no">
            Trubarjeva cesta 31
            <br />
            1000 Ljubljana
          </p>
          <a className={s.brzoGumb} href={navigacija({ geo: HOSTEL_GEO })}>
            <Znak ime="home" />
            {DO_HOSTELA[jezik]}
          </a>
        </section>
      </div>
    </main>
  );
}
