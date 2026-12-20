import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { Photo } from "@/components/Photo";
import { Topo } from "@/components/Topo";

async function getPost(slug: string) {
  const news = await getContent("news");
  return news.find((n) => n.slug === slug && n.published) ?? null;
}

export async function generateStaticParams() {
  return (await getContent("news")).filter((n) => n.published).map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps<"/actualites/[slug]">): Promise<Metadata> {
  const p = await getPost((await params).slug);
  return p ? { title: p.title, description: p.excerpt, openGraph: { type: "article", publishedTime: p.date } } : {};
}

export default async function Page({ params }: PageProps<"/actualites/[slug]">) {
  const p = await getPost((await params).slug);
  if (!p) notFound();
  return (
    <article>
      <header className="grain relative overflow-hidden bg-forest pt-40 pb-16 text-bone">
        <Topo seed={53} className="absolute inset-0 h-full w-full text-lime" opacity={0.12} />
        <div className="container-x relative max-w-5xl">
          <Link href="/actualites" className="eyebrow text-lime link-u">← Actualités</Link>
          <p className="eyebrow mt-10 opacity-60">{formatDate(p.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
          <h1 className="display-lg mt-4">{p.title}</h1>
          <p className="mt-8 max-w-2xl text-xl text-bone/80">{p.excerpt}</p>
        </div>
      </header>
      <div className="container-x -mt-1 max-w-5xl"><Photo media={p.cover} className="aspect-[16/9] w-full" seed={81} cut="corner" priority /></div>
      <div className="container-x prose-asso max-w-3xl py-16 text-lg md:py-24">
        {p.body.split(/\n{2,}/).map((para, i) => <p key={i}>{para}</p>)}
      </div>
    </article>
  );
}
