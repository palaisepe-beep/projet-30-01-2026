import type { Metadata } from "next";
import { isAdmin } from "@/lib/auth";
import { getContent } from "@/lib/content";
import { FORM_TYPES, listSubmissions, type FormType } from "@/lib/submissions";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { AdminApp } from "@/components/admin/AdminApp";
import { emailStatus } from "@/lib/notify";

export const metadata: Metadata = { title: "Administration", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAdmin())) return <AdminLogin devHint={process.env.NODE_ENV !== "production" && !process.env.ADMIN_PASSWORD} />;
  const [texts, settings, stats, events, team, partners, news, gallery] = await Promise.all([
    getContent("texts"), getContent("settings"), getContent("stats"), getContent("events"), getContent("team"), getContent("partners"), getContent("news"), getContent("gallery"),
  ]);
  const counts = Object.fromEntries(await Promise.all((Object.keys(FORM_TYPES) as FormType[]).map(async (t) => [t, (await listSubmissions(t)).length]))) as Record<FormType, number>;
  return <AdminApp initial={{ texts, settings, stats, events, team, partners, news, gallery }} counts={counts} formTypes={FORM_TYPES} emails={emailStatus(settings)} />;
}
