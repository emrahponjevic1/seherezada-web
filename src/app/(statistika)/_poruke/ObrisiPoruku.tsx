"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { obrisiPoruku } from "./panelAkcije";
import s from "@/app/(statistika)/_qr/Statistika.module.css";

/** Briše eno sporočilo, po potrditvi. */
export default function ObrisiPoruku({ id }: { id: number }) {
  const router = useRouter();
  const [radi, start] = useTransition();

  function obrisi() {
    if (!confirm("Obrisati ovu poruku?\n\nOvo se ne može vratiti.")) return;
    start(async () => {
      const r = await obrisiPoruku(id);
      if (r.greska) {
        alert(r.greska);
        return;
      }
      router.refresh();
    });
  }

  return (
    <button type="button" className={s.dugmeOpasno} onClick={obrisi} disabled={radi}>
      {radi ? "Brišem…" : "Obriši"}
    </button>
  );
}
