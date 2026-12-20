import type { Metadata } from "next";
import Link from "next/link";
import { getContent, getPublishedNews } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { RichText, titleLines } from "@/lib/richtext";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { Newsletter } from "@/components/Newsletter";

export const metadata: Metadata = { title: "Actualités", description: "Les dernières nouvelles de l'association : sorties, bilans, coulisses et annonces." };

export default async function Page() {
  const [news, texts] = await Promise.all([getPublishedNews(), getContent("texts")]);
  const [first, ...rest] = news;
  return (
    <>
      <PageHero eyebrow="Actualités" title={titleLines(texts.news.title)} seed={47} />
      <section className="bg-bone py-20 md:py-28">
        <div className="container-x">
          {!first && <p className="py-20 text-center opacity-60">Aucune actualité publiée pour le moment.</p>}
          {first && (
            <Link href={`/actualites/${first.slug}`} className="group grid gap-8 lg:grid-cols-12">
              <div className="overflow-hidden lg:col-span-7">
                <Photo media={first.cover} className="aspect-[16/10] w-full transition-transform duration-1000 group-hover:scale-[1.03]" seed={81} cut="slant" />
              </div>
              <div className="flex flex-col justify-center lg:col-span-5">
                <span className="eyebrow opacity-60">{formatDate(first.date, { day: "numeric", month: "long", year: "numeric" })}</span>
                <h2 className="display-md mt-4 text-forest group-hover:underline group-hover:decoration-lime group-hover:decoration-[6px]">{first.title}</h2>
                <p className="mt-6 text-lg opacity-75">{first.excerpt}</p>
                <span className="eyebrow mt-8 font-bold">Lire l&apos;article →</span>
              </div>
            </Link>
          )}
          {rest.length > 0 && (
            <ul className="mt-20 grid gap-x-6 gap-y-14 md:grid-cols-3">
              {rest.map((n, i) => (
                <Reveal as="li" key={n.id} delay={(i % 3) * 0.08}>
                  <Link href={`/actualites/${n.slug}`} className="group block">
                    <Photo media={n.cover} className="aspect-[4/3] w-full" seed={90 + i} tone={i % 2 ? "ink" : "forest"} />
                    <span className="eyebrow mt-5 block opacity-60">{formatDate(n.date, { day: "numeric", month: "long", year: "numeric" })}</span>
                    <h3 className="display mt-2 text-3xl group-hover:text-forest">{n.title}</h3>
                    <p className="mt-2 opacity-70">{n.excerpt}</p>
                  </Link>
                </Reveal>
              ))}
            </ul>
          )}
        </div>
      </section>
      <section className="bg-forest py-20 text-bone">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-end">
          <p className="display-md">{titleLines(texts.news.newsletterTitle)}</p>
          <Newsletter successText={texts.footer.newsletterSuccess} />
        </div>
      </section>
    </>
  );
}
