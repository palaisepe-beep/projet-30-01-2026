import { NextResponse } from "next/server";
import crypto from "crypto";
import { isAdmin } from "@/lib/auth";
import { BLOB_ENABLED, writeFile } from "@/lib/storage";

const TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif", "image/svg+xml": "svg", "video/mp4": "mp4", "application/pdf": "pdf" };
// Vercel limite la taille d'un envoi à 4,5 Mo : les photos sont compressées dans le navigateur avant l'envoi.
const MAX = BLOB_ENABLED || process.env.VERCEL ? 4.4 * 1024 * 1024 : 25 * 1024 * 1024;

export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "Fichier manquant ou trop lourd." }, { status: 400 });
  const ext = TYPES[file.type];
  if (!ext) return NextResponse.json({ error: "Format non accepté (JPG, PNG, WebP, AVIF, SVG, MP4, PDF)." }, { status: 400 });
  if (file.size > MAX) return NextResponse.json({ error: `Fichier trop lourd (${Math.floor(MAX / 1024 / 1024)} Mo max).` }, { status: 400 });
  const base = file.name.replace(/\.[^.]+$/, "").normalize("NFD").replace(/[^\w-]+/g, "-").toLowerCase().slice(0, 40) || "media";
  const name = `${base}-${crypto.randomBytes(3).toString("hex")}.${ext}`;
  await writeFile(`uploads/${name}`, Buffer.from(await file.arrayBuffer()), file.type);
  return NextResponse.json({ url: `/media/${name}` });
}
