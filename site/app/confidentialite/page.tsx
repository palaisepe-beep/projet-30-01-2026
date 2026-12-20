import type { Metadata } from "next";
import { getContent, getSettings } from "@/lib/content";
import { RichText } from "@/lib/richtext";
import { legalVars } from "@/lib/legal";
import { LegalLayout } from "@/components/LegalLayout";

export const metadata: Metadata = { title: "Politique de confidentialité" };

export default async function Page() {
  const [s, texts] = await Promise.all([getSettings(), getContent("texts")]);
  return <LegalLayout title="Confidentialité"><RichText text={texts.legal.privacy} vars={legalVars(s)} /></LegalLayout>;
}
