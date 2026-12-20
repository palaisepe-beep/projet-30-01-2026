"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { RunEvent } from "@/lib/types";
import { RouteThumb } from "./RouteThumb";
import { Newsletter } from "./Newsletter";

const EventMap = dynamic(() => import("./EventMap"), { ssr: false, loading: () => <div className="h-full w-full animate-pulse bg-forest-2" /> });

const LEVEL_DOTS: Record<string, number> = { Découverte: 1, Intermédiaire: 2, Confirmé: 3 };
const MONTHS = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];

export type EventWithPlaces = RunEvent & { remaining: number };

function fmt(iso: string) {
  const d = new Date(`${iso}T12:00:00`);
  return {
    day: String(d.getDate()).padStart(2, "0"),
    month: d.toLocaleDateString("fr-FR", { month: "short" }).replace(".", "").toUpperCase(),
    long: d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }),
  };
}

export function Level({ level }: { level: string }) {
  const n = LEVEL_DOTS[level] ?? 1;
  return (
    <span className="inline-flex items-center gap-2">
      <span className="flex gap-0.5" aria-hidden>{[1, 2, 3].map((i) => <span key={i} className={`h-3 w-1.5 ${i <= n ? "bg-current" : "bg-current/20"}`} />)}</span>
      {level}
    </span>
  );
}

function Calendar({ events, selected, onSelect }: { events: EventWithPlaces[]; selected: string | null; onSelect: (d: string | null) => void }) {
  const first = events[0]?.date ?? new Date().toISOString().slice(0, 10);
  const [cursor, setCursor] = useState(() => new Date(`${first.slice(0, 7)}-01T12:00:00`));
  const y = cursor.getFullYear(), m = cursor.getMonth();
  const days = new Date(y, m + 1, 0).getDate();
  const offset = (new Date(y, m, 1).getDay() + 6) % 7;
  const dates = new Set(events.map((e) => e.date));
  const iso = (d: number) => `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  return (
    <div className="bg-ink p-6 text-bone">
      <div className="mb-5 flex items-center justify-between">
        <button onClick={() => setCursor(new Date(y, m - 1, 1, 12))} className="grid h-9 w-9 place-items-center ring-1 ring-bone/20 hover:bg-lime hover:text-ink" aria-label="Mois précédent">←</button>
        <p className="display text-2xl">{MONTHS[m]} <span className="text-lime">{y}</span></p>
        <button onClick={() => setCursor(new Date(y, m + 1, 1, 12))} className="grid h-9 w-9 place-items-center ring-1 ring-bone/20 hover:bg-lime hover:text-ink" aria-label="Mois suivant">→</button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center">
        {["L", "M", "M", "J", "V", "S", "D"].map((d, i) => <span key={i} className="eyebrow pb-2 opacity-40">{d}</span>)}
        {Array.from({ length: offset }).map((_, i) => <span key={`o${i}`} />)}
        {Array.from({ length: days }, (_, i) => i + 1).map((d) => {
          const has = dates.has(iso(d));
          const sel = selected === iso(d);
          return (
            <button key={d} disabled={!has} onClick={() => onSelect(sel ? null : iso(d))} aria-pressed={sel}
              className={`relative aspect-square text-sm tabular-nums transition ${has ? (sel ? "bg-lime font-bold text-ink" : "font-bold text-lime ring-1 ring-lime/50 hover:bg-lime hover:text-ink") : "opacity-30"}`}>
              {d}
            </button>
          );
        })}
      </div>
      {selected && <button onClick={() => onSelect(null)} className="eyebrow mt-4 text-lime">× Toutes les dates</button>}
    </div>
  );
}

export function EventsExplorer({ events, compact = false, emptyTitle = "Les prochaines dates arrivent très bientôt", emptyText = "" }: { events: EventWithPlaces[]; compact?: boolean; emptyTitle?: string; emptyText?: string }) {
  const [active, setActive] = useState<string | null>(null);
  const [date, setDate] = useState<string | null>(null);
  const [level, setLevel] = useState<string>("Tous");
  const filtered = useMemo(() => events.filter((e) => (!date || e.date === date) && (level === "Tous" || e.level === level)), [events, date, level]);
  const list = compact ? filtered.slice(0, 3) : filtered;

  if (!events.length)
    return (
      <div className="grain relative grid gap-10 overflow-hidden bg-forest p-8 text-bone md:grid-cols-2 md:items-end md:p-14">
        <div>
          <p className="eyebrow mb-6 flex items-center gap-3 text-lime"><span className="h-2 w-2 animate-pulse bg-lime" />Calendrier en préparation</p>
          <p className="display-md">{emptyTitle}</p>
          {emptyText && <p className="mt-6 max-w-lg text-bone/75">{emptyText}</p>}
        </div>
        <div className="relative z-10"><Newsletter /></div>
      </div>
    );

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="lg:col-span-7">
        {!compact && (
          <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filtrer par niveau">
            {["Tous", "Découverte", "Intermédiaire", "Confirmé"].map((l) => (
              <button key={l} onClick={() => setLevel(l)} aria-pressed={level === l}
                className={`eyebrow px-4 py-2.5 ring-1 transition ${level === l ? "bg-lime text-ink ring-lime" : "ring-current/25 hover:ring-current"}`}>{l}</button>
            ))}
          </div>
        )}
        <ul className="divide-y divide-current/15 border-y border-current/15">
          {list.map((e, i) => {
            const f = fmt(e.date);
            const full = e.remaining <= 0;
            return (
              <li key={e.id} onMouseEnter={() => setActive(e.id)} onFocus={() => setActive(e.id)}
                className={`group relative grid grid-cols-[auto_1fr] gap-x-5 gap-y-3 py-6 transition-colors sm:grid-cols-[88px_1fr_120px] sm:gap-x-8 ${active === e.id ? "bg-current/[0.04]" : ""}`}>
                <div className="row-span-2 flex flex-col items-center justify-start pt-1 sm:row-span-1">
                  <span className="display text-5xl leading-none">{f.day}</span>
                  <span className="eyebrow mt-1">{f.month}</span>
                </div>
                <div className="min-w-0">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="eyebrow opacity-50">Sortie {String(i + 1).padStart(2, "0")}</span>
                    {e.sample && <span className="eyebrow bg-current/10 px-2 py-0.5" title="Événement de démonstration à remplacer depuis l'admin">Exemple</span>}
                  </div>
                  <h3 className="display text-3xl leading-none sm:text-4xl">
                    <Link href={`/evenements/${e.slug}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-lime group-hover:decoration-4 group-hover:underline-offset-4">{e.title}</Link>
                  </h3>
                  <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm sm:grid-cols-4">
                    <div><dt className="eyebrow opacity-50">Heure</dt><dd className="font-semibold">{e.time.replace(":", "h")}</dd></div>
                    <div><dt className="eyebrow opacity-50">Distance</dt><dd className="font-semibold">{e.distanceKm} km</dd></div>
                    <div><dt className="eyebrow opacity-50">Niveau</dt><dd className="font-semibold"><Level level={e.level} /></dd></div>
                    <div><dt className="eyebrow opacity-50">Places</dt><dd className={`font-semibold ${full ? "text-red-500" : ""}`}>{full ? "Complet" : `${e.remaining} / ${e.places}`}</dd></div>
                  </dl>
                  <p className="mt-3 text-sm opacity-60">↳ {e.meetingPoint}</p>
                </div>
                <div className="col-start-2 flex items-center gap-4 sm:col-start-3 sm:flex-col sm:items-end sm:justify-between">
                  <RouteThumb route={e.route} className="h-16 w-16 sm:h-20 sm:w-20" stroke="currentColor" />
                  <span className="eyebrow relative z-10 whitespace-nowrap bg-lime px-3 py-2 font-bold text-ink transition group-hover:bg-ink group-hover:text-lime">{full ? "Liste d'attente" : "S'inscrire →"}</span>
                </div>
              </li>
            );
          })}
          {!list.length && <li className="py-10 opacity-60">Aucune sortie ne correspond à ces critères.</li>}
        </ul>
      </div>
      <div className="flex flex-col gap-6 lg:col-span-5">
        <div className="relative h-[380px] overflow-hidden lg:h-[460px]">
          <EventMap events={filtered.length ? filtered : events} activeId={active} onSelect={setActive} />
          <span className="eyebrow pointer-events-none absolute top-3 left-3 z-[500] bg-ink/80 px-2 py-1 text-lime">Carte des parcours</span>
        </div>
        {!compact && <Calendar events={events} selected={date} onSelect={setDate} />}
      </div>
    </div>
  );
}
