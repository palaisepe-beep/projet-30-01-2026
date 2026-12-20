import type { Metadata } from "next";
import { getContent, getSettings } from "@/lib/content";
import { RichText } from "@/lib/richtext";
import { legalVars } from "@/lib/legal";
import { LegalLayout } from "@/components/LegalLayout";

export const metadata: Metadata = { title: "Mentions légales", robots: { index: false } };

export default async function Page() {
  const [s, texts] = await Promise.all([getSettings(), getContent("texts")]);
  return <LegalLayout title="Mentions légales"><RichText text={texts.legal.mentions} vars={legalVars(s)} /></LegalLayout>;
}
