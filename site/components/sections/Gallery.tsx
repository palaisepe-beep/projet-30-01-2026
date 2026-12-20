import type { GalleryItem } from "@/lib/types";
import { titleLines } from "@/lib/richtext";
import { SectionLabel } from "../Button";
import { Photo } from "../Photo";
import { ImageReveal, LineReveal, Parallax } from "../Reveal";

const SPAN: Record<GalleryItem["format"], string> = {
  wide: "md:col-span-8 aspect-[16/9]",
  landscape: "md:col-span-7 aspect-[4/3]",
  portrait: "md:col-span-4 aspect-[3/4]",
  square: "md:col-span-5 aspect-square",
};

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-6">
      {items.map((g, i) => (
        <Parallax key={g.id} speed={i % 3 === 1 ? 0.12 : 0.04} className={`${SPAN[g.format]} ${i % 4 === 2 ? "md:mt-16" : ""}`}>
          <ImageReveal className="relative h-full w-full" delay={(i % 3) * 0.08}>
            {g.after ? (
              <div className="grid h-full grid-cols-2 gap-1">
                <div className="relative"><Photo media={g.image} className="h-full w-full" tone="mineral" seed={60 + i} /><span className="eyebrow absolute top-3 left-3 bg-ink px-2 py-1 text-bone">Avant</span></div>
                <div className="relative"><Photo media={g.after} className="h-full w-full" tone="lime" seed={70 + i} /><span className="eyebrow absolute top-3 left-3 bg-lime px-2 py-1 text-ink">Après</span></div>
              </div>
            ) : (
              <Photo media={g.image} className="h-full w-full" tone={i % 3 === 0 ? "forest" : i % 3 === 1 ? "ink" : "mineral"} seed={50 + i} />
            )}
            <span className="eyebrow absolute top-3 right-3 z-10 bg-bone px-2 py-1 text-ink">{g.category}</span>
          </ImageReveal>
        </Parallax>
      ))}
    </div>
  );
}

export function Gallery({ items, label, title }: { items: GalleryItem[]; label: string; title: string }) {
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-bone md:py-36">
      <div className="container-x">
        <div className="mb-14 grid gap-6 md:mb-20 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SectionLabel index="06" className="text-lime">{label}</SectionLabel>
            <h2 className="display-lg mt-6"><LineReveal lines={titleLines(title)} /></h2>
          </div>
        </div>
        <GalleryGrid items={items} />
      </div>
    </section>
  );
}
