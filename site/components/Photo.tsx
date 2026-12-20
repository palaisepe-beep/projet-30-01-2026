import type { Media } from "@/lib/types";
import { Topo } from "./Topo";

const CUTS = { none: "", slant: "cut-slant", notch: "cut-notch", corner: "cut-corner", step: "cut-step" } as const;

/**
 * Bloc photographique. Si aucune image n'est fournie, affiche un visuel d'attente
 * graphique (courbes de niveau, coordonnées, brief photo) au lieu d'une photo de banque d'images.
 */
export function Photo({ media, className = "", cut = "none", tone = "forest", seed = 3, priority = false, duotone = false, coords }: {
  media: Media; className?: string; cut?: keyof typeof CUTS; tone?: "forest" | "ink" | "mineral" | "lime"; seed?: number; priority?: boolean; duotone?: boolean; coords?: string;
}) {
  const bg = { forest: "bg-forest text-lime", ink: "bg-ink text-lime", mineral: "bg-mineral text-forest", lime: "bg-lime text-forest" }[tone];
  return (
    <figure className={`grain relative overflow-hidden ${CUTS[cut]} ${media.src ? "bg-ink" : bg} ${className}`}>
      {media.src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={media.src} alt={media.alt} loading={priority ? "eager" : "lazy"} decoding="async"
          className={`absolute inset-0 h-full w-full object-cover ${duotone ? "grayscale contrast-[1.15] brightness-[1.04] transition-[filter] duration-700 group-hover:contrast-[1.2]" : ""}`} />
      ) : (
        <div className="absolute inset-0" role="img" aria-label={media.alt}>
          <Topo seed={seed} className="absolute inset-0 h-full w-full" opacity={0.35} cx={300 + (seed * 97) % 400} cy={300 + (seed * 53) % 400} />
          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
            <div className="photo-brief max-w-[80%]">
              <span className="eyebrow block opacity-70">Photo à venir</span>
              {media.brief && <span className="mt-1 block text-xs leading-snug opacity-80">{media.brief}</span>}
            </div>
            <span className="eyebrow shrink-0 opacity-60">{coords ?? "43.60°N 1.44°E"}</span>
          </div>
          <span className="absolute top-4 left-4 h-3 w-3 border-t border-l border-current opacity-60" />
          <span className="absolute top-4 right-4 h-3 w-3 border-t border-r border-current opacity-60" />
        </div>
      )}
      {duotone && media.src && <div className="absolute inset-0 bg-forest mix-blend-multiply opacity-20 transition-opacity duration-700 group-hover:opacity-0" />}
    </figure>
  );
}
