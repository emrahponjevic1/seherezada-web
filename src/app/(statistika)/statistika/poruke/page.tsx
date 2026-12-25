import { LOCALES } from "@/data/site";
import { LOCATIONS } from "@/data/locations";
import s from "@/app/(statistika)/_qr/Statistika.module.css";
import { imaBazu } from "@/app/(statistika)/_qr/baza";
import { bazniUrl } from "@/app/(statistika)/_qr/bazniUrl";
import { broj, datumVrijeme } from "@/app/(statistika)/_qr/format";
import KopirajDugme from "@/app/(statistika)/_qr/KopirajDugme";
import NemaBaze from "@/app/(statistika)/_qr/NemaBaze";
import Prijava from "@/app/(statistika)/_qr/Prijava";
import { jePrijavljen } from "@/app/(statistika)/_qr/sesija";
import Zaglavlje from "@/app/(statistika)/_qr/Zaglavlje";
import { Zvijezda } from "@/app/(statistika)/_poruke/Obrazac";
import ObrisiPoruku from "@/app/(statistika)/_poruke/ObrisiPoruku";
import { MESECEV_HRAMBE, pripraviPorukeTabelu } from "@/app/(statistika)/_poruke/shema";
import { NAJVEC_NA_STRANICI, porukeGostiju, sazetakPoruka } from "@/app/(statistika)/_poruke/upiti";
import p from "@/app/(statistika)/_poruke/Poruke.module.css";

// ---------------------------------------------------------------------------
// SPOROČILA GOSTOV — vse, kar so gostje poslali prek /mnenje
// ---------------------------------------------------------------------------

export const metadata = { title: "Poruke gostiju" };

/** Kontakt kot povezava, kadar je videti kot e-pošta ali telefon. */
function Kontakt({ v }: { v: string }) {
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return <a href={`mailto:${v}`}>{v}</a>;
  if (/^\+?[\d\s()/.-]{6,}$/.test(v)) return <a href={`tel:${v.replace(/[^\d+]/g, "")}`}>{v}</a>;
  return <>{v}</>;
}

export default async function PorukePage() {
  if (!(await jePrijavljen())) return <Prijava />;
  if (!imaBazu()) return <NemaBaze />;

  await pripraviPorukeTabelu();
  const [poruke, { ukupno, prosjek }] = await Promise.all([porukeGostiju(), sazetakPoruka()]);
  const domena = bazniUrl();

  return (
    <main className={s.sekcija}>
      <div className={s.kontejner}>
        <Zaglavlje
          naslov="Poruke gostiju"
          podnaslov={`Šta su ti gosti napisali preko dugmeta na linktreeu. Vidi ih samo ko ima lozinku panela. Brišu se same nakon ${MESECEV_HRAMBE} mjeseci.`}
          meta={
            ukupno > 0 && (
              <>
                <span className={`${s.cip} ${s.cipNaglasak}`}>Ukupno: {broj(ukupno)}</span>
                {prosjek !== null && (
                  <span className={`${s.cip} ${s.cipNaglasak}`}>Prosječna ocjena: {prosjek.toFixed(1).replace(".", ",")}</span>
                )}
              </>
            )
          }
        />

        {poruke.length === 0 ? (
          <section className={s.kartica}>
            <h2 className={s.karticaNaslov}>Još nema poruka</h2>
            <p className={s.podnaslov}>
              Na linktreeu dodaj dugme koje vodi na jedan od ovih linkova. Svaki lokal ima svoj, pa ćeš znati odakle je
              poruka.
            </p>
            {LOCATIONS.map((l) => {
              const link = `${domena}/mnenje/${l.id}`;
              return (
                <div key={l.id} className={p.porukaDno}>
                  <span className={p.kontakt}>
                    {l.street}: {link.replace(/^https?:\/\//, "")}
                  </span>
                  <KopirajDugme tekst={link} />
                </div>
              );
            })}
          </section>
        ) : (
          <ul className={p.lista}>
            {poruke.map((m) => (
              <li key={m.id} className={p.poruka}>
                <div className={p.porukaGlava}>
                  {m.ocjena !== null && (
                    <span className={p.maleZvijezde} role="img" aria-label={`Ocjena ${m.ocjena} od 5`}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <span key={n} className={n <= (m.ocjena ?? 0) ? p.puna : undefined}>
                          <Zvijezda />
                        </span>
                      ))}
                    </span>
                  )}
                  <span>{datumVrijeme(m.vrijeme)}</span>
                  <span>{LOCATIONS.find((l) => l.id === m.lokacija)?.street ?? "Lokal nije naveden"}</span>
                  <span>{LOCALES.find((l) => l.code === m.jezik)?.name ?? m.jezik}</span>
                </div>

                {m.tekst ? (
                  <p className={p.porukaTekst}>{m.tekst}</p>
                ) : (
                  <p className={p.bezTeksta}>Gost je ostavio samo ocjenu.</p>
                )}

                <div className={p.porukaDno}>
                  {m.kontakt ? (
                    <span className={p.kontakt}>
                      <Kontakt v={m.kontakt} />
                    </span>
                  ) : (
                    <span className={p.bezKontakta}>Bez kontakta</span>
                  )}
                  <ObrisiPoruku id={m.id} />
                </div>
              </li>
            ))}
          </ul>
        )}

        {ukupno > NAJVEC_NA_STRANICI && (
          <p className={s.pomoc}>Prikazano je najnovijih {NAJVEC_NA_STRANICI} poruka.</p>
        )}
      </div>
    </main>
  );
}
