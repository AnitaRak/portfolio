import { existsSync } from "node:fs";
import { join } from "node:path";

// Vercel fournit le domaine de production au moment du build.
const productionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = productionDomain ? `https://${productionDomain}` : "http://localhost:3000";

/** Chemin du CV, ou null tant que public/cv.pdf n'existe pas : le bouton est alors masqué. */
export const cvPath = existsSync(join(process.cwd(), "public", "cv.pdf")) ? "/cv.pdf" : null;
