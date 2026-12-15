import { existsSync } from "node:fs";
import { join } from "node:path";

/** Adresse publique du site, utilisée pour le référencement et les aperçus de lien. */
export const siteUrl = "https://anitarakotoarisoa.vercel.app";

/** Chemin du CV, ou null tant que public/cv.pdf n'existe pas : le bouton est alors masqué. */
export const cvPath = existsSync(join(process.cwd(), "public", "cv.pdf")) ? "/cv.pdf" : null;
