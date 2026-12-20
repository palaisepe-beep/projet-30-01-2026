import "server-only";
import path from "path";

/**
 * Dossier des données modifiables (contenus, médias, formulaires).
 * En production sur Railway : monter un volume et définir DATA_DIR=/data.
 * En local : la racine du projet (content/ et data/).
 */
export const DATA_DIR = process.env.DATA_DIR || "";
export const SEED_CONTENT_DIR = path.join(process.cwd(), "content");
export const CONTENT_DIR = DATA_DIR ? path.join(DATA_DIR, "content") : SEED_CONTENT_DIR;
export const UPLOADS_DIR = path.join(DATA_DIR || path.join(process.cwd(), "data"), "uploads");
export const SUBMISSIONS_DIR = path.join(DATA_DIR || path.join(process.cwd(), "data"), "submissions");
