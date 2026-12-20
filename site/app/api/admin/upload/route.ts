import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import { isAdmin } from "@/lib/auth";
import { UPLOADS_DIR } from "@/lib/paths";

const TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif", "image/svg+xml": "svg", "video/mp4": "mp4", "application/pdf": "pdf" };
const MAX = 25 * 1024 * 1024;

export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "Fichier manquant" }, { status: 400 });
  const ext = TYPES[file.type];
  if (!ext) return NextResponse.json({ error: "Format non accepté (JPG, PNG, WebP, AVIF, SVG, MP4, PDF)." }, { status: 400 });
  if (file.size > MAX) return NextResponse.json({ error: "Fichier trop lourd (25 Mo max)." }, { status: 400 });
  const base = file.name.replace(/\.[^.]+$/, "").normalize("NFD").replace(/[^\w-]+/g, "-").toLowerCase().slice(0, 40) || "media";
  const name = `${base}-${crypto.randomBytes(3).toString("hex")}.${ext}`;
  const dir = UPLOADS_DIR;
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
  return NextResponse.json({ url: `/media/${name}` });
}
