import { baza } from "@/app/(statistika)/_qr/baza";

// ---------------------------------------------------------------------------
// TABELA SPOROČIL GOSTOV
//
// Vrstica = eno sporočilo s strani /mnenje. Gumb "Nekaj ni bilo v redu?" na
// strani s povezavami pripelje gosta tja.
//
// Ta datoteka namerno NE kliče pripraviQrTabele() in se ne dotika tabel QR
// kod, skeniranj in strani s povezavami: kode so natisnjene in visijo v lokalu.
//
// OSEBNI PODATKI
// Kontakt je neobvezen in ga vpiše gost sam. IP naslova, brskalnika in odtisa
// ni. Rok hrambe (MESECEV_HRAMBE) piše gostu pod obrazcem, izvaja pa ga
// /statistika/budilica vsak dan.
// ---------------------------------------------------------------------------

/** Če to številko spremeniš, se spremeni tudi besedilo pod obrazcem (tekst.ts). */
export const MESECEV_HRAMBE = 12;

const SHEMA = `
create table if not exists poruke_gostiju (
  id        bigserial primary key,
  vrijeme   timestamptz not null default now(),
  lokacija  text not null default '',
  jezik     text not null,
  ocjena    smallint check (ocjena between 1 and 5),
  tekst     text not null default '',
  kontakt   text not null default ''
);

create index if not exists poruke_gostiju_vrijeme on poruke_gostiju (vrijeme);

-- Isto kot pri ostalih tabelah: Supabasov javni API je ne more ne brati ne
-- pisati. Naš strežnik se poveže kot lastnik in ga RLS ne omejuje.
alter table poruke_gostiju enable row level security;
`;

let pripravljeno: Promise<void> | null = null;

export function pripraviPorukeTabelu() {
  pripravljeno ??= baza()
    .unsafe(SHEMA)
    .then(() => undefined)
    .catch((e) => {
      pripravljeno = null;
      throw e;
    });
  return pripravljeno;
}
