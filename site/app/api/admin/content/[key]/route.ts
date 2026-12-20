import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { getContent, saveContent } from "@/lib/content";
import { CONTENT_KEYS, type ContentKey } from "@/lib/types";

function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  return !origin || origin === new URL(req.url).origin;
}

export async function GET(_req: Request, ctx: RouteContext<"/api/admin/content/[key]">) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  const { key } = await ctx.params;
  if (!CONTENT_KEYS.includes(key as ContentKey)) return NextResponse.json({ error: "Inconnu" }, { status: 404 });
  return NextResponse.json(await getContent(key as ContentKey));
}

export async function PUT(req: Request, ctx: RouteContext<"/api/admin/content/[key]">) {
  if (!(await isAdmin()) || !sameOrigin(req)) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  const { key } = await ctx.params;
  if (!CONTENT_KEYS.includes(key as ContentKey)) return NextResponse.json({ error: "Inconnu" }, { status: 404 });
  const value = await req.json().catch(() => null);
  const isList = !["settings", "stats", "texts"].includes(key);
  if (value === null || (isList ? !Array.isArray(value) : typeof value !== "object" || Array.isArray(value)))
    return NextResponse.json({ error: "Format invalide" }, { status: 400 });
  try {
    await saveContent(key as ContentKey, value);
  } catch (e) {
    return NextResponse.json({ error: `Écriture impossible : ${(e as Error).message}. Vérifiez que le stockage Vercel Blob est bien relié au projet (voir README).` }, { status: 500 });
  }
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
