import Link from "next/link";
import type { LocaleCode } from "@/data/site";
import { NAZAD } from "./tekst";

/** Povezava nazaj na prvo stran vodnika; jezik ostane isti. */
export default function Nazad({ jezik, className }: { jezik: LocaleCode; className: string }) {
  return (
    <Link className={className} href={`/hostel?jezik=${jezik}`}>
      <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 12H6M11.5 6l-6 6 6 6" />
      </svg>
      {NAZAD[jezik]}
    </Link>
  );
}
