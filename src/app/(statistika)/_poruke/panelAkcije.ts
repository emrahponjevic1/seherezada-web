"use server";

import { baza, imaBazu } from "@/app/(statistika)/_qr/baza";
import { jePrijavljen } from "@/app/(statistika)/_qr/sesija";

/** Briše eno vrstico iz poruke_gostiju in ničesar drugega. Samo prijavljen. */
export async function obrisiPoruku(id: number): Promise<{ greska?: string }> {
  if (!(await jePrijavljen())) return { greska: "Prijava je istekla. Osvježi stranicu i prijavi se ponovo." };
  if (!imaBazu()) return { greska: "Baza nije povezana." };
  if (!Number.isInteger(id) || id <= 0) return { greska: "Neispravna poruka." };

  try {
    const r = await baza()`delete from poruke_gostiju where id = ${id}`;
    if (r.count === 0) return { greska: "Poruka ne postoji (možda je već obrisana)." };
    return {};
  } catch (e) {
    console.error("PORUKE: brisanje nije uspjelo", e);
    return { greska: "Brisanje nije uspjelo. Pokušaj ponovo." };
  }
}
