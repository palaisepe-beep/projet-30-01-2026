import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { PageHero } from "@/components/PageHero";
import { TeamGrid } from "@/components/sections/Story";
import { Button } from "@/components/Button";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = { title: "Notre équipe", description: "Les fondateurs et bénévoles qui font vivre l'association." };

export default async function Page() {
  const team = await getContent("team");
  return (
    <>
      <PageHero eyebrow="Notre équipe" title={["Les visages", <span key="m" className="text-lime">du mouvement.</span>]} seed={37}
        intro="Une équipe de jeunes passionnés qui ont décidé de passer de l'envie à l'action. Bénévoles, toutes et tous." />
      <section className="bg-bone py-20 md:py-32">
        <div className="container-x"><TeamGrid team={team} /></div>
      </section>
      <section className="bg-forest py-20 text-bone">
        <div className="container-x flex flex-wrap items-center justify-between gap-8">
          <p className="display-md max-w-3xl">Envie de rejoindre l&apos;équipe <span className="text-lime">d&apos;organisation&nbsp;?</span></p>
          <Button href="/benevole">Devenir bénévole</Button>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
