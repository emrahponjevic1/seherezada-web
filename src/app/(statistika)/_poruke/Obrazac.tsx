"use client";

import { useRef, useState, useTransition } from "react";
import { posaljiPoruku } from "./akcije";
import { NAJVEC_KONTAKT, NAJVEC_TEKST } from "./granice";
import type { TekstObrasca } from "./tekst";
import p from "./Poruke.module.css";

// ---------------------------------------------------------------------------
// OBRAZEC ZA GOSTA (v brskalniku)
//
// Zahvala je enaka ne glede na število zvezdic — glej pravilo v tekst.ts.
// ---------------------------------------------------------------------------

export function Zvijezda() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.9l2.8 5.7 6.3.9-4.55 4.4 1.1 6.25L12 17.2l-5.65 2.95 1.1-6.25L2.9 9.5l6.3-.9z" />
    </svg>
  );
}

export default function Obrazac({
  lokacija,
  jezik,
  t,
  politika,
}: {
  lokacija: string;
  jezik: string;
  t: TekstObrasca;
  /** Naslov politike zasebnosti v jeziku gosta. */
  politika: string;
}) {
  const [ocjena, setOcjena] = useState<number | null>(null);
  const [tekst, setTekst] = useState("");
  const [kontakt, setKontakt] = useState("");
  const [greska, setGreska] = useState<string | null>(null);
  const [poslano, setPoslano] = useState(false);
  const [salje, start] = useTransition();
  const zamka = useRef<HTMLInputElement>(null);

  function posalji(e: React.FormEvent) {
    e.preventDefault();
    if (ocjena === null && !tekst.trim()) return setGreska(t.prazno);

    setGreska(null);
    start(async () => {
      try {
        const r = await posaljiPoruku({ lokacija, jezik, ocjena, tekst, kontakt, zamka: zamka.current?.value ?? "" });
        if (r.ok) {
          setPoslano(true);
          window.scrollTo({ top: 0 });
        } else {
          setGreska(r.greska === "prazno" ? t.prazno : t.greska);
        }
      } catch {
        setGreska(t.greska);
      }
    });
  }

  if (poslano) {
    return (
      <section className={`${p.kartica} ${p.hvala}`} role="status">
        <span className={p.hvalaZnak} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <h2 className={p.hvalaNaslov}>{t.hvala}</h2>
        {kontakt.trim() && <p className={p.uvod}>{t.hvalaKontakt}</p>}
      </section>
    );
  }

  return (
    <form onSubmit={posalji} noValidate className={p.kartica}>
      {/* Zamka za robote: človek je ne vidi in je ne more doseči s tipkovnico. */}
      <input ref={zamka} type="text" name="web" tabIndex={-1} autoComplete="off" className={p.zamka} aria-hidden="true" />

      <fieldset className={p.polje}>
        <legend className={p.oznaka}>{t.ocjena}</legend>
        <div className={p.zvijezde}>
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className={`${p.zvijezda} ${ocjena !== null && n <= ocjena ? p.puna : ""}`}>
              <input
                type="radio"
                name="ocjena"
                value={n}
                checked={ocjena === n}
                onChange={() => {
                  setOcjena(n);
                  setGreska(null);
                }}
                aria-label={`${n} / 5`}
              />
              <Zvijezda />
            </label>
          ))}
        </div>
        <div className={p.krajevi} aria-hidden="true">
          <span>{t.najnize}</span>
          <span>{t.najvise}</span>
        </div>
      </fieldset>

      <div className={p.polje}>
        <label htmlFor="poruka" className={p.oznaka}>
          {t.poruka}
        </label>
        <textarea
          id="poruka"
          className={p.unos}
          rows={5}
          maxLength={NAJVEC_TEKST}
          placeholder={t.porukaPrimjer}
          value={tekst}
          onChange={(e) => {
            setTekst(e.target.value);
            setGreska(null);
          }}
        />
      </div>

      <div className={p.polje}>
        <label htmlFor="kontakt" className={p.oznaka}>
          {t.kontakt} <span className={p.neobavezno}>({t.neobavezno})</span>
        </label>
        <input
          id="kontakt"
          type="text"
          className={p.unos}
          maxLength={NAJVEC_KONTAKT}
          autoComplete="off"
          autoCapitalize="none"
          aria-describedby="kontakt-pomoc"
          value={kontakt}
          onChange={(e) => setKontakt(e.target.value)}
        />
        <p id="kontakt-pomoc" className={p.pomoc}>
          {t.kontaktPomoc}
        </p>
      </div>

      {greska && (
        <p className={p.greska} role="alert">
          {greska}
        </p>
      )}

      <button type="submit" className={p.dugme} disabled={salje}>
        {salje ? t.saljem : t.posalji}
      </button>

      <p className={p.sitno}>
        {t.privatnost}{" "}
        <a href={politika} target="_blank" rel="noreferrer">
          {t.politika}
        </a>
      </p>
    </form>
  );
}
