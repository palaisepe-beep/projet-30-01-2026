import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { titleLines } from "@/lib/richtext";
import { PageHero } from "@/components/PageHero";
import { TeamGrid } from "@/components/sections/Story";
import { Button } from "@/components/Button";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = { title: "Notre équipe", description: "Les fondateurs et bénévoles qui font vivre l'association." };

export default async function Page() {
  const [team, texts] = await Promise.all([getContent("team"), getContent("texts")]);
  const t = texts.team;
  return (
    <>
      <PageHero eyebrow="Notre équipe" title={titleLines(t.title)} seed={37} intro={t.intro} />
      <section className="bg-bone py-20 md:py-32">
        <div className="container-x"><TeamGrid team={team} /></div>
      </section>
      <section className="bg-forest py-20 text-bone">
        <div className="container-x flex flex-wrap items-center justify-between gap-8">
          <p className="display-md max-w-3xl">{titleLines(t.joinText)}</p>
          <Button href="/benevole">Devenir bénévole</Button>
        </div>
      </section>
      <FinalCta title={texts.home.ctaTitle} actions={texts.home.ctaActions} />
    </>
  );
}
