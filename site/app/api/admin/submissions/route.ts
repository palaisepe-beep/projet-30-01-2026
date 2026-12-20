import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { deleteSubmission, FORM_TYPES, type FormType, listSubmissions } from "@/lib/submissions";

export async function GET(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  const url = new URL(req.url);
  const type = url.searchParams.get("type") as FormType;
  if (!(type in FORM_TYPES)) return NextResponse.json({ error: "Inconnu" }, { status: 404 });
  const list = await listSubmissions(type);
  if (url.searchParams.get("format") === "csv") {
    const cols = Array.from(new Set(list.flatMap((s) => Object.keys(s.data))));
    const q = (v: string) => `"${(v ?? "").replace(/"/g, '""')}"`;
    const csv = [["date", ...cols].map(q).join(";"), ...list.map((s) => [s.createdAt, ...cols.map((c) => s.data[c])].map(q).join(";"))].join("\n");
    return new Response("\uFEFF" + csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="${type}.csv"` } });
  }
  return NextResponse.json(list);
}

export async function DELETE(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  const { type, id } = await req.json();
  if (!(type in FORM_TYPES)) return NextResponse.json({ error: "Inconnu" }, { status: 404 });
  await deleteSubmission(type, id);
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
