import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { sendTestEmail } from "@/lib/notify";

export async function POST() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  try {
    return NextResponse.json(await sendTestEmail());
  } catch (e) {
    return NextResponse.json({ ok: false, message: `Erreur du site : ${(e as Error).message}` });
  }
}
