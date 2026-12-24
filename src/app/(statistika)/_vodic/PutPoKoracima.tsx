import type { LocaleCode } from "@/data/site";
import { javniPrevoz, navigacija, type Mjesto } from "./mjesta";
import { redVoznjeUrl, type Put, type VrstaKoraka } from "./putevi";
import { AUTOM, PJESKE, RED_VOZNJE, UZIVO } from "./tekst";
import s from "./Vodic.module.css";

// Pot po korakih pod krajem: najprej koraki, nato gumbi z živimi podatki.
// Besedila in viri so v putevi.ts.

const BUS = (
  <>
    <rect x="4.5" y="4" width="15" height="13" rx="2.5" />
    <path d="M4.5 11.5h15M7.5 17v2.5M16.5 17v2.5M8 14.3h.01M16 14.3h.01" />
  </>
);

const RISBE: Record<VrstaKoraka, React.ReactNode> = {
  hoda: (
    <>
      <circle cx="13" cy="4.5" r="1.6" />
      <path d="M8 21l3-6 2.5 2.5V21M10.5 14.5l1-6L8 10.5V13M11.5 8.5l3 3 3 .8" />
    </>
  ),
  bus: BUS,
  voz: (
    <>
      <rect x="5.5" y="3.5" width="13" height="13.5" rx="3" />
      <path d="M5.5 11h13M9 14h.01M15 14h.01M8.5 17L6 20.5M15.5 17l2.5 3.5" />
    </>
  ),
  taxi: (
    <>
      <path d="M4 16.5v-4l2-5.5h12l2 5.5v4zM4 12.5h16M10 7V4.5h4V7M7 16.5V19M17 16.5V19" />
    </>
  ),
};

export default function PutPoKoracima({ mjesto, put, jezik }: { mjesto: Mjesto; put: Put; jezik: LocaleCode }) {
  const uzivoIme = put.uzivo?.ime ? ` (${put.uzivo.ime})` : "";

  return (
    <div className={s.putTijelo}>
      <ol className={`${s.koraci} ${put.izbor ? s.izbor : ""}`}>
        {put.koraci.map((k, i) => (
          <li key={i} className={s.korak}>
            <span className={s.korakIkona}>
              <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {RISBE[k.vrsta]}
              </svg>
            </span>
            <span className={s.korakTekst}>
              {k.tekst[jezik]}
              {k.detalj && <span className={s.korakDetalj}>{k.detalj[jezik]}</span>}
            </span>
          </li>
        ))}
      </ol>

      <div className={s.akcije}>
        {put.uzivo && (
          <a className={`${s.akcija} ${s.akcijaGlavna}`} href={javniPrevoz(put.uzivo)}>
            {UZIVO[jezik]}
            {uzivoIme}
          </a>
        )}
        {put.redVoznje !== undefined && (
          <a className={s.akcija} href={redVoznjeUrl(put.redVoznje, jezik)}>
            {RED_VOZNJE[jezik]}
          </a>
        )}
        <a className={s.akcija} href={navigacija(mjesto)}>
          {(mjesto.voznja === undefined ? PJESKE : AUTOM)[jezik]}
        </a>
      </div>
    </div>
  );
}
