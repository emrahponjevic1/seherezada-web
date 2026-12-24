"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { bojaCss, type Boja } from "./boje";
import type { ImeZnaka } from "./ikone";
import Mapa, { type TackaMape } from "./Mapa";
import Znak from "./Znak";
import s from "./Vodic.module.css";

// ---------------------------------------------------------------------------
// ZEMLJEVID + SEZNAM ENE KATEGORIJE
//
// Zemljevid stoji, premika se samo seznam pod njim. Tap na vrstico kraj
// najprej pokaže na zemljevidu, v vrstici pa se odpre gumb za navigacijo
// (izleti, letališče: pot po korakih). Tap na krogec odpre isto vrstico.
//
// Vrstice so <details>, zato se odprejo tudi, preden se naloži JavaScript.
// Besedila pridejo že v jeziku gosta, da v brskalnik ne gre vseh šest.
// ---------------------------------------------------------------------------

export interface RedListe extends TackaMape {
  opis: string;
  udaljenost: string;
  /** Povezava, ki odpre navigacijo. */
  href: string;
  grupa?: string;
  bojaIme: Boja;
  /** Pot po korakih, izrisana na strežniku. */
  put?: React.ReactNode;
}

export interface GrupaListe {
  id: string;
  naziv: string;
  znak: ImeZnaka;
  boja: Boja;
}

export default function Pregled({
  redovi,
  grupe,
  natpisi,
  hostel,
  nazad,
  zaglavlje,
}: {
  redovi: RedListe[];
  grupe: GrupaListe[];
  natpisi: { sve: string; hostel: string; mapa: string; navigacija: string };
  hostel: { lat: number; lng: number };
  /** Gumb Nazaj, ki stoji na zemljevidu. */
  nazad: React.ReactNode;
  /** Naslov, uputa in opozorila nad seznamom. */
  zaglavlje: React.ReactNode;
}) {
  const [grupa, setGrupa] = useState<string | null>(null);
  const vidljivi = useMemo(() => (grupa ? redovi.filter((r) => r.grupa === grupa) : redovi), [grupa, redovi]);
  const [izabrano, setIzabrano] = useState<string | null>(null);
  const saMape = useRef(false);

  const izaberiNaMapi = useCallback((id: string | null) => {
    saMape.current = true;
    setIzabrano(id);
  }, []);
  const izaberiGrupu = (id: string | null) => {
    setIzabrano(null);
    setGrupa(id);
  };

  // Odprta vrstica mora biti vidna v celoti. S tapom na zemljevidu ali z
  // dolgo potjo po korakih gre na vrh seznama, sicer se premakne, kolikor je treba.
  useEffect(() => {
    const red = izabrano && document.getElementById(izabrano);
    if (!red) return;
    const naVrh = saMape.current || red.dataset.put !== undefined;
    const mirno = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    red.scrollIntoView({ block: naVrh ? "start" : "nearest", behavior: mirno ? "auto" : "smooth" });
  }, [izabrano]);

  const razdjeli = grupe.length ? grupe.filter((g) => !grupa || g.id === grupa) : [null];

  return (
    <>
      <div className={s.okvirMape}>
        <Mapa tacke={vidljivi} sve={!grupa} izabrano={izabrano} onIzbor={izaberiNaMapi} hostel={hostel} natpisHostela={natpisi.hostel} natpisMape={natpisi.mapa} />
        {nazad}
      </div>

      <div className={s.list}>
        <div className={s.sredina}>
          {zaglavlje}

          {grupe.length > 0 && (
            <div className={s.filteri}>
              <button type="button" className={s.filter} aria-pressed={!grupa} onClick={() => izaberiGrupu(null)}>
                {natpisi.sve}
              </button>
              {grupe.map((g) => (
                <button key={g.id} type="button" className={s.filter} aria-pressed={grupa === g.id} onClick={() => izaberiGrupu(g.id)}>
                  <Znak ime={g.znak} velicina={17} />
                  {g.naziv}
                </button>
              ))}
            </div>
          )}

          {razdjeli.map((g) => (
            <section key={g?.id ?? "sve"} className={s.razdjel}>
              {g && <h2 className={s.razdjelNaslov}>{g.naziv}</h2>}
              <ul className={s.mjesta}>
                {redovi
                  .filter((r) => !g || r.grupa === g.id)
                  .map((r) => (
                    <li key={r.id}>
                      <Red
                        r={r}
                        navigacija={natpisi.navigacija}
                        otvoren={r.id === izabrano}
                        onTap={() => {
                          saMape.current = false;
                          setIzabrano(r.id === izabrano ? null : r.id);
                        }}
                      />
                    </li>
                  ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}

function Red({ r, navigacija, otvoren, onTap }: { r: RedListe; navigacija: string; otvoren: boolean; onTap: () => void }) {
  return (
    <details className={s.put} id={r.id} name="mjesto" open={otvoren} data-put={r.put ? "" : undefined}>
      <summary
        className={s.red}
        onClick={(e) => {
          // Odpiranje vodi React, da sta seznam in zemljevid vedno enaka.
          e.preventDefault();
          onTap();
        }}
      >
        <span className={s.znacka} style={bojaCss(r.bojaIme)}>
          <Znak ime={r.znak} velicina={21} />
        </span>
        <span className={s.podaci}>
          <span className={s.ime}>{r.ime}</span>
          <span className={s.opis}>{r.opis}</span>
          <span className={s.udaljenost}>{r.udaljenost}</span>
        </span>
        <span className={s.otvori}>
          <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 9.5l6 6 6-6" />
          </svg>
        </span>
      </summary>
      {r.put ?? (
        <div className={s.putTijelo}>
          <a className={`${s.akcija} ${s.akcijaGlavna}`} href={r.href}>
            <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor" aria-hidden="true">
              <path d="M20.6 3.4a1 1 0 0 0-1.05-.23l-16 6a1 1 0 0 0 .08 1.9l6.7 1.9 1.9 6.7a1 1 0 0 0 1.9.08l6-16a1 1 0 0 0-.23-1.05z" />
            </svg>
            {navigacija}
          </a>
        </div>
      )}
    </details>
  );
}
