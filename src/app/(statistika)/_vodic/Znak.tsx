import { IKONE, type ImeZnaka } from "./ikone";

/** Ikona iz ikone.ts. Vsebina je naša statična risba, zato je vgradnja varna. */
export default function Znak({ ime, velicina = 20, debljina = 1.9 }: { ime: ImeZnaka; velicina?: number; debljina?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={velicina}
      height={velicina}
      fill="none"
      stroke="currentColor"
      strokeWidth={debljina}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: IKONE[ime] }}
    />
  );
}
