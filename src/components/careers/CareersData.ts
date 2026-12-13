// Oglasi so se preselili v src/data/jobs.ts — tam so tudi navodila za dodajanje.
// Ta datoteka ostaja samo zato, da obstoječi uvozi ne odpovejo.
export type { JobPosition } from "@/data/jobs";
export {
  OPEN_POSITIONS as JOBS_DATA,
  HAS_OPEN_POSITIONS,
  jobBySlug,
  oglasVJeziku,
  slugOglasa,
} from "@/data/jobs";
