import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { jezikGosta } from "@/app/(statistika)/_linkovi/tekst";
import { BOJE } from "@/app/(statistika)/_vodic/boje";
import { HOSTEL_GEO, KATEGORIJE, imeMjesta, navigacija } from "@/app/(statistika)/_vodic/mjesta";
import Nazad from "@/app/(statistika)/_vodic/Nazad";
import Pregled, { type RedListe } from "@/app/(statistika)/_vodic/Pregled";
import PutPoKoracima from "@/app/(statistika)/_vodic/PutPoKoracima";
import { IME_HOSTELA, MAPA, NAVIGACIJA, SVE, TAPNI, TAPNI_PUT, VI_STE_TU, udaljenost } from "@/app/(statistika)/_vodic/tekst";
import s from "@/app/(statistika)/_vodic/Vodic.module.css";

// Ena kategorija: zemljevid zgoraj, seznam pod njim (_vodic/Pregled.tsx).
// Tu se vsebina iz mjesta.ts prevede v jezik gosta.

type Props = {
  params: Promise<{ kategorija: string }>;
  searchParams: Promise<{ jezik?: string }>;
};

async function pripremi({ params, searchParams }: Props) {
  const [{ kategorija }, { jezik: trazeni }, zaglavlja] = await Promise.all([params, searchParams, headers()]);
  return {
    jezik: jezikGosta(zaglavlja.get("accept-language"), trazeni, "en"),
    kategorija: KATEGORIJE.find((k) => k.slug === kategorija),
  };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { jezik, kategorija } = await pripremi(props);
  return kategorija ? { title: `${kategorija.naslov[jezik]} · ${IME_HOSTELA}` } : {};
}

export default async function KategorijaPage(props: Props) {
  const { jezik, kategorija } = await pripremi(props);
  // Napačen ali star naslov: gost dobi seznam skupin, ne napake.
  if (!kategorija) redirect("/hostel");

  const redovi: RedListe[] = kategorija.mjesta.map((m) => {
    const grupa = kategorija.grupe?.find((g) => g.id === m.grupa);
    const boja = grupa?.boja ?? kategorija.boja;
    return {
      id: m.id,
      ime: imeMjesta(m, jezik),
      opis: m.opis[jezik],
      udaljenost: udaljenost(m, jezik),
      lat: m.geo.lat,
      lng: m.geo.lng,
      href: navigacija(m),
      znak: m.znak ?? grupa?.znak ?? kategorija.znak,
      boja: BOJE[boja].jaka,
      bojaIme: boja,
      // Začetni pogled zajame ožje središče; bolj oddaljene pokaže filter.
      daleko: Boolean(m.daleko) || (m.hoda ?? 0) > 15,
      grupa: m.grupa,
      put: m.put && <PutPoKoracima mjesto={m} put={m.put} jezik={jezik} />,
    };
  });

  return (
    <main className={s.telo} lang={jezik}>
      <Pregled
        redovi={redovi}
        grupe={(kategorija.grupe ?? []).map((g) => ({ ...g, naziv: g.naziv[jezik] }))}
        natpisi={{ sve: SVE[jezik], hostel: VI_STE_TU[jezik], mapa: MAPA[jezik], navigacija: NAVIGACIJA[jezik] }}
        hostel={HOSTEL_GEO}
        nazad={<Nazad jezik={jezik} className={s.nazad} />}
        zaglavlje={
          <>
            <h1 className={s.naslov}>{kategorija.naslov[jezik]}</h1>
            <p className={s.uputa}>{(kategorija.mjesta.some((m) => m.put) ? TAPNI_PUT : TAPNI)[jezik]}</p>

            {kategorija.pozivi && (
              <div className={s.pozivi}>
                {kategorija.pozivi.map((p) => (
                  <a key={p.broj} className={s.poziv} href={`tel:${p.broj}`}>
                    <span className={s.pozivBroj}>{p.broj}</span>
                    <span className={s.pozivNaziv}>{p.naziv[jezik]}</span>
                  </a>
                ))}
              </div>
            )}

            {kategorija.napomena && <p className={s.napomena}>{kategorija.napomena[jezik]}</p>}
          </>
        }
      />
    </main>
  );
}
