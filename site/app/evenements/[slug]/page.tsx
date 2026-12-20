import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getContent, getEventBySlug } from "@/lib/content";
import { registrationsByEvent } from "@/lib/submissions";
import { formatDate } from "@/lib/format";
import { parseRoute, routeLength, routeToPath } from "@/lib/geo";
import { Form } from "@/components/Form";
import { GpsTrace } from "@/components/GpsTrace";
import { Level } from "@/components/EventsExplorer";
import { SingleEventMap } from "@/components/SingleEventMap";
import { Topo } from "@/components/Topo";
import { Reveal } from "@/components/Reveal";

export async function generateStaticParams() {
  const events = await getContent("events");
  return events.filter((e) => e.published).map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/evenements/[slug]">): Promise<Metadata> {
  const e = await getEventBySlug((await params).slug);
  if (!e) return {};
  return { title: `${e.title} — ${formatDate(e.date)}`, description: `${e.distanceKm} km, niveau ${e.level}. Rendez-vous : ${e.meetingPoint}. ${e.description}` };
}

export default async function Page({ params }: PageProps<"/evenements/[slug]">) {
  const e = await getEventBySlug((await params).slug);
  if (!e) notFound();
  const regs = await registrationsByEvent();
  const remaining = Math.max(0, e.places - (regs[e.id] ?? 0));
  const pts = parseRoute(e.route);
  const past = e.date < new Date().toISOString().slice(0, 10);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "SportsEvent", name: e.title, startDate: `${e.date}T${e.time}:00+01:00`,
    eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: e.meetingPoint, geo: { "@type": "GeoCoordinates", latitude: e.lat, longitude: e.lng }, address: e.city },
    description: e.description, isAccessibleForFree: true, maximumAttendeeCapacity: e.places,
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="grain relative overflow-hidden bg-forest pt-36 pb-16 text-bone md:pt-44">
        <Topo seed={e.title.length} className="absolute inset-0 h-full w-full text-lime" opacity={0.12} />
        <div className="container-x relative grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Link href="/evenements" className="eyebrow text-lime link-u">← Toutes les sorties</Link>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="eyebrow bg-lime px-2 py-1 text-ink">{formatDate(e.date)} · {e.time.replace(":", "h")}</span>
              {e.sample && <span className="eyebrow bg-bone/10 px-2 py-1">Événement d&apos;exemple</span>}
            </div>
            <h1 className="display-xl mt-6">{e.title}</h1>
          </div>
          <div className="hidden items-end lg:col-span-4 lg:flex">
            <GpsTrace d={routeToPath(pts, 100, 100, 6)} className="aspect-square w-full" width={3} />
          </div>
        </div>
        <dl className="container-x relative mt-12 grid grid-cols-2 border-t border-bone/15 md:grid-cols-5">
          {[
            ["Distance", `${e.distanceKm} km`],
            ["Niveau", <Level key="l" level={e.level} />],
            ["Départ", e.time.replace(":", "h")],
            ["Places restantes", past ? "Terminé" : remaining > 0 ? `${remaining} / ${e.places}` : "Complet"],
            ["Tracé mesuré", pts.length > 1 ? `≈ ${routeLength(pts).toFixed(1)} km` : "—"],
          ].map(([k, v]) => (
            <div key={String(k)} className="border-b border-bone/15 py-5 pr-4 md:border-b-0">
              <dt className="eyebrow text-bone/50">{k}</dt>
              <dd className="display mt-2 text-2xl md:text-3xl">{v}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="bg-bone py-16 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="relative h-[420px] overflow-hidden md:h-[520px]"><SingleEventMap event={e} /></div>
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <Reveal>
                <p className="eyebrow mb-3 opacity-50">Rendez-vous</p>
                <p className="text-xl font-semibold">{e.meetingPoint}</p>
                <p className="opacity-60">{e.city} · {e.lat.toFixed(4)}° N, {e.lng.toFixed(4)}° E</p>
                <a className="mt-3 inline-block text-sm underline underline-offset-4" target="_blank" rel="noopener noreferrer"
                  href={`https://www.openstreetmap.org/?mlat=${e.lat}&mlon=${e.lng}#map=17/${e.lat}/${e.lng}`}>Ouvrir l&apos;itinéraire ↗</a>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="eyebrow mb-3 opacity-50">Le programme</p>
                <p className="leading-relaxed opacity-80">{e.description}</p>
              </Reveal>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-ink p-8 text-bone md:p-10 lg:sticky lg:top-24">
              <p className="display-sm mb-2">{past ? "Sortie terminée" : remaining > 0 ? "Je m'inscris" : "Liste d'attente"}</p>
              <p className="mb-8 text-sm opacity-60">{past ? "Retrouve les prochaines sorties dans le calendrier." : "Gratuit. Tu reçois un rappel la veille avec les dernières infos."}</p>
              {!past && (
                <Form type="inscription" tone="dark" hidden={{ eventId: e.id, eventTitle: e.title, eventDate: e.date }}
                  submitLabel={remaining > 0 ? "Valider mon inscription" : "Rejoindre la liste d'attente"}
                  success={<>Ton inscription à <strong>{e.title}</strong> est enregistrée. Rendez-vous le {formatDate(e.date)} à {e.time.replace(":", "h")} !</>}
                  consentText="J'accepte que mes données soient utilisées pour gérer mon inscription à cette sortie."
                  fields={[
                    { name: "firstName", label: "Prénom", required: true, autoComplete: "given-name" },
                    { name: "lastName", label: "Nom", required: true, autoComplete: "family-name" },
                    { name: "email", label: "E-mail", type: "email", required: true, autoComplete: "email", full: true },
                    { name: "phone", label: "Téléphone (urgence)", type: "tel", autoComplete: "tel" },
                    { name: "level", label: "Ton niveau", type: "select", options: ["Je débute", "Je cours régulièrement", "Je cours beaucoup"] },
                  ]} />
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
