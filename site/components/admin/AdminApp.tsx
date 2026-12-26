"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { ContentMap, ContentKey } from "@/lib/types";
import { ObjectEditor, type FieldDef } from "./fields";
import { TEXT_GROUPS } from "./textSchemas";

const LEVELS = ["Découverte", "Intermédiaire", "Confirmé"];

const SCHEMAS: Record<Exclude<ContentKey, "settings" | "stats" | "texts">, { title: string; itemLabel: (x: any) => string; fields: FieldDef[]; blank: () => any; help?: string }> = {
  events: {
    title: "Événements",
    help: "Ajoutez vos sorties ici. Tant qu'aucune sortie à venir n'est publiée, le site affiche « Les prochaines dates arrivent très bientôt » (texte modifiable dans Textes du site). Les sorties passées sont automatiquement retirées du calendrier.",
    itemLabel: (e) => `${e.date} — ${e.title}${e.sample ? " (exemple)" : ""}${e.published ? "" : " [brouillon]"}`,
    fields: [
      { path: "title", label: "Titre", type: "text" },
      { path: "slug", label: "Adresse (slug)", type: "text", help: "ex. boucle-des-ponts → /evenements/boucle-des-ponts" },
      { path: "date", label: "Date", type: "date" },
      { path: "time", label: "Heure de départ", type: "time" },
      { path: "meetingPoint", label: "Lieu de rendez-vous", type: "text", wide: true },
      { path: "city", label: "Ville", type: "text" },
      { path: "distanceKm", label: "Distance (km)", type: "number" },
      { path: "lat", label: "Latitude du départ", type: "number" },
      { path: "lng", label: "Longitude du départ", type: "number" },
      { path: "level", label: "Niveau", type: "select", options: LEVELS },
      { path: "places", label: "Nombre de places", type: "number" },
      { path: "description", label: "Description", type: "textarea" },
      { path: "route", label: "Tracé GPS (une paire « latitude,longitude » par ligne)", type: "route", help: "Astuce : exportez un GPX depuis Strava / Komoot et copiez les coordonnées, ou tracez sur geojson.io." },
      { path: "published", label: "Publié", type: "checkbox" },
    ],
    blank: () => ({ id: `ev-${Date.now()}`, slug: `sortie-${Date.now().toString(36)}`, title: "Nouvelle sortie", date: new Date().toISOString().slice(0, 10), time: "09:30", meetingPoint: "", city: "Toulouse", lat: 43.6047, lng: 1.4442, distanceKm: 5, level: "Découverte", places: 30, description: "", route: "", sample: false, published: false }),
  },
  team: {
    title: "Équipe",
    itemLabel: (m) => `${m.firstName} — ${m.role}${m.photo?.src ? "" : " (photo à ajouter)"}`,
    fields: [
      { path: "firstName", label: "Prénom et nom", type: "text" },
      { path: "role", label: "Fonction", type: "text" },
      { path: "bio", label: "Courte présentation", type: "textarea" },
      { path: "photo", label: "Portrait", type: "media" },
      { path: "placeholder", label: "Présentation provisoire (texte grisé en italique)", type: "checkbox" },
    ],
    blank: () => ({ id: `m-${Date.now()}`, firstName: "Prénom", role: "Fonction", bio: "", photo: { src: "", alt: "Portrait" }, placeholder: false }),
  },
  partners: {
    title: "Partenaires",
    help: "N'ajoutez que des partenaires ayant formellement donné leur accord pour l'affichage de leur logo.",
    itemLabel: (p) => `${p.name} (${p.category})`,
    fields: [
      { path: "name", label: "Nom", type: "text" },
      { path: "category", label: "Catégorie", type: "select", options: ["Entreprise", "Collectivité", "Établissement scolaire", "Association", "Média"] },
      { path: "url", label: "Site web", type: "url" },
      { path: "logo", label: "Logo (SVG ou PNG transparent)", type: "file" },
    ],
    blank: () => ({ id: `p-${Date.now()}`, name: "Nouveau partenaire", category: "Entreprise", logo: "", url: "" }),
  },
  news: {
    title: "Actualités",
    itemLabel: (n) => `${n.date} — ${n.title}${n.published ? "" : " [brouillon]"}`,
    fields: [
      { path: "title", label: "Titre", type: "text" },
      { path: "slug", label: "Adresse (slug)", type: "text" },
      { path: "date", label: "Date", type: "date" },
      { path: "published", label: "Publié", type: "checkbox" },
      { path: "excerpt", label: "Chapô", type: "textarea" },
      { path: "body", label: "Texte (paragraphes séparés par une ligne vide)", type: "textarea" },
      { path: "cover", label: "Image de couverture", type: "media" },
    ],
    blank: () => ({ id: `n-${Date.now()}`, slug: `article-${Date.now().toString(36)}`, title: "Nouvel article", date: new Date().toISOString().slice(0, 10), excerpt: "", body: "", cover: { src: "", alt: "" }, published: false }),
  },
  gallery: {
    title: "Galerie",
    itemLabel: (g) => `${g.category} · ${g.format} — ${g.image?.src ? "photo ✓" : "photo à venir"}`,
    fields: [
      { path: "category", label: "Catégorie", type: "select", options: ["Groupe", "Paysage", "Convivialité", "Ramassage", "Portrait", "Avant / Après"] },
      { path: "format", label: "Format", type: "select", options: ["wide", "landscape", "portrait", "square"] },
      { path: "image", label: "Photo (ou « avant »)", type: "media" },
      { path: "after", label: "Photo « après » (catégorie Avant / Après uniquement)", type: "media" },
    ],
    blank: () => ({ id: `g-${Date.now()}`, category: "Groupe", format: "landscape", image: { src: "", alt: "" } }),
  },
};

const SETTINGS_FIELDS: FieldDef[] = [
  { path: "name", label: "Nom de l'association (logo)", type: "text" },
  { path: "tagline", label: "Signature (onglet du navigateur)", type: "text" },
  { path: "seoDescription", label: "Description pour Google et les partages", type: "textarea" },
  { path: "googleVerification", label: "Code de vérification Google Search Console (balise ou code seul)", type: "text", wide: true },
  { path: "legalName", label: "Dénomination légale complète", type: "text", wide: true },
  { path: "city", label: "Ville", type: "text" },
  { path: "coordinates", label: "Coordonnées affichées", type: "text" },
  { path: "email", label: "E-mail de contact", type: "text" },
  { path: "phone", label: "Téléphone", type: "text" },
  { path: "address", label: "Adresse du siège", type: "text", wide: true },
  { path: "rna", label: "N° RNA", type: "text" },
  { path: "siret", label: "SIRET", type: "text" },
  { path: "publicationDirector", label: "Directeur·rice de publication", type: "text" },
  { path: "host", label: "Hébergeur (mentions légales)", type: "text" },
  { path: "socials.instagram", label: "Instagram (URL)", type: "url" },
  { path: "socials.linkedin", label: "LinkedIn (URL)", type: "url" },
  { path: "socials.tiktok", label: "TikTok (URL)", type: "url" },
  { path: "helloasso.membershipWidget", label: "HelloAsso — widget adhésion", type: "url", help: "https://www.helloasso.com/associations/…/adhesions/…/widget" },
  { path: "helloasso.membershipUrl", label: "HelloAsso — lien adhésion (si pas de widget)", type: "url" },
  { path: "helloasso.donationWidget", label: "HelloAsso — widget don", type: "url" },
  { path: "helloasso.donationUrl", label: "HelloAsso — lien don (si pas de widget)", type: "url" },
  { path: "partnershipDeckUrl", label: "Dossier de partenariat (PDF)", type: "file" },
  { path: "sections.impact", label: "Accueil : afficher « Notre impact »", type: "checkbox" },
  { path: "sections.events", label: "Accueil : afficher « Prochains événements »", type: "checkbox" },
  { path: "sections.steps", label: "Accueil : afficher « Comment participer »", type: "checkbox" },
  { path: "sections.story", label: "Accueil : afficher « Notre histoire »", type: "checkbox" },
  { path: "sections.gallery", label: "Accueil : afficher la galerie (apparaît dès qu'au moins une photo est ajoutée)", type: "checkbox" },
  { path: "sections.partners", label: "Accueil : afficher les partenaires", type: "checkbox" },
  { path: "showPhotoBriefs", label: "Afficher les consignes photo sur les visuels d'attente (mode préparation)", type: "checkbox" },
  { path: "hero.video", label: "Vidéo d'accueil (MP4, optionnelle)", type: "file" },
  { path: "hero.image", label: "Photo d'accueil", type: "media" },
  { path: "mission.image", label: "Photo « Notre mission »", type: "media" },
  { path: "story.image", label: "Photo « Notre histoire »", type: "media" },
];

const STATS_FIELDS: FieldDef[] = [
  { path: "mode", label: "Nature des chiffres", type: "select", options: ["goals", "results"], help: "goals = objectifs (affiché comme tels) · results = résultats réellement mesurés" },
  { path: "periodLabel", label: "Libellé de période", type: "text" },
  { path: "updatedAt", label: "Date de mise à jour", type: "date" },
  { path: "note", label: "Note affichée", type: "textarea" },
  ...[0, 1, 2, 3].flatMap((i) => [
    { path: `items.${i}.label`, label: `Indicateur ${i + 1} — libellé`, type: "text" as const },
    { path: `items.${i}.value`, label: `Indicateur ${i + 1} — valeur`, type: "number" as const },
    { path: `items.${i}.unit`, label: `Indicateur ${i + 1} — unité`, type: "text" as const },
  ]),
];

type Tab = ContentKey | "dashboard" | "submissions";

function SaveBar({ dirty, saving, onSave, msg }: { dirty: boolean; saving: boolean; onSave: () => void; msg: string }) {
  return (
    <div className="sticky top-0 z-10 -mx-6 mb-6 flex items-center justify-between gap-4 border-b border-ink/10 bg-bone/95 px-6 py-3 backdrop-blur">
      <span className={`text-sm ${msg.startsWith("Erreur") ? "text-red-600" : "text-ink/60"}`}>{msg || (dirty ? "Modifications non enregistrées" : "À jour")}</span>
      <button onClick={onSave} disabled={!dirty || saving} className="adm-btn-primary">{saving ? "Enregistrement…" : "Enregistrer et publier"}</button>
    </div>
  );
}

function useSaver<K extends ContentKey>(key: K, initial: ContentMap[K]) {
  const [value, setValue] = useState(initial);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const update = (v: ContentMap[K]) => { setValue(v); setDirty(true); setMsg(""); };
  const save = async () => {
    setSaving(true);
    const res = await fetch(`/api/admin/content/${key}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(value) });
    const json = await res.json().catch(() => ({}));
    setSaving(false);
    if (res.ok) { setDirty(false); setMsg("Enregistré ✓ — le site est à jour."); } else setMsg(`Erreur : ${json.error ?? res.status}`);
  };
  return { value, update, dirty, saving, save, msg };
}

function ObjectPanel<K extends "settings" | "stats">({ k, initial, schema, intro }: { k: K; initial: ContentMap[K]; schema: FieldDef[]; intro?: React.ReactNode }) {
  const s = useSaver(k, initial);
  return (
    <>
      <SaveBar dirty={s.dirty} saving={s.saving} onSave={s.save} msg={s.msg} />
      {intro}
      <ObjectEditor schema={schema} value={s.value} onChange={s.update} />
    </>
  );
}

function TextsPanel({ initial }: { initial: ContentMap["texts"] }) {
  const s = useSaver("texts", initial);
  const [group, setGroup] = useState(TEXT_GROUPS[0].key);
  const g = TEXT_GROUPS.find((x) => x.key === group)!;
  return (
    <>
      <SaveBar dirty={s.dirty} saving={s.saving} onSave={s.save} msg={s.msg} />
      <div className="mb-6 flex flex-wrap gap-2">
        {TEXT_GROUPS.map((x) => (
          <button key={x.key} onClick={() => setGroup(x.key)} className={x.key === group ? "adm-btn-primary" : "adm-btn"}>{x.label}</button>
        ))}
      </div>
      <p className="mb-6 border-l-4 border-lime bg-white p-4 text-sm">Les modifications de tous les groupes sont enregistrées ensemble avec le bouton « Enregistrer et publier ».</p>
      <div className="max-w-4xl"><ObjectEditor schema={g.fields} value={s.value} onChange={s.update} /></div>
    </>
  );
}

function ListPanel<K extends keyof typeof SCHEMAS>({ k, initial }: { k: K; initial: any[] }) {
  const s = useSaver(k as ContentKey, initial as any);
  const list = s.value as unknown as any[];
  const schema = SCHEMAS[k];
  const [open, setOpen] = useState<string | null>(null);
  const set = (next: any[]) => s.update(next as any);
  const move = (i: number, d: number) => { const n = [...list]; const [x] = n.splice(i, 1); n.splice(i + d, 0, x); set(n); };
  return (
    <>
      <SaveBar dirty={s.dirty} saving={s.saving} onSave={s.save} msg={s.msg} />
      {schema.help && <p className="mb-6 border-l-4 border-lime bg-white p-4 text-sm">{schema.help}</p>}
      <button onClick={() => { const b = schema.blank(); set([b, ...list]); setOpen(b.id); }} className="adm-btn mb-4">+ Ajouter</button>
      <ul className="space-y-2">
        {list.map((item, i) => (
          <li key={item.id} className="bg-white ring-1 ring-ink/10">
            <div className="flex items-center gap-2 p-3">
              <button onClick={() => setOpen(open === item.id ? null : item.id)} className="flex-1 text-left font-semibold">{open === item.id ? "▾" : "▸"} {schema.itemLabel(item)}</button>
              <button disabled={i === 0} onClick={() => move(i, -1)} className="adm-btn !px-2" aria-label="Monter">↑</button>
              <button disabled={i === list.length - 1} onClick={() => move(i, 1)} className="adm-btn !px-2" aria-label="Descendre">↓</button>
              <button onClick={() => confirm("Supprimer cet élément ?") && set(list.filter((x) => x.id !== item.id))} className="adm-btn !px-2 text-red-600" aria-label="Supprimer">✕</button>
            </div>
            {open === item.id && (
              <div className="border-t border-ink/10 p-5">
                <ObjectEditor schema={schema.fields} value={item} onChange={(v) => set(list.map((x) => (x.id === item.id ? v : x)))} />
              </div>
            )}
          </li>
        ))}
        {!list.length && <li className="p-6 text-center text-sm text-ink/50">Aucun élément.</li>}
      </ul>
    </>
  );
}

function Submissions({ formTypes }: { formTypes: Record<string, string> }) {
  const [type, setType] = useState(Object.keys(formTypes)[0]);
  const [rows, setRows] = useState<{ id: string; createdAt: string; data: Record<string, string> }[]>([]);
  const [loading, setLoading] = useState(false);
  const load = async (t: string) => {
    setLoading(true);
    const res = await fetch(`/api/admin/submissions?type=${t}`);
    setRows(res.ok ? await res.json() : []);
    setLoading(false);
  };
  useEffect(() => { load(type); }, [type]);
  const remove = async (id: string) => {
    if (!confirm("Supprimer définitivement cette entrée (droit à l'effacement) ?")) return;
    await fetch("/api/admin/submissions", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type, id }) });
    load(type);
  };
  return (
    <>
      <div className="mb-6 flex flex-wrap items-center gap-2">
        {Object.entries(formTypes).map(([k, v]) => (
          <button key={k} onClick={() => setType(k)} className={k === type ? "adm-btn-primary" : "adm-btn"}>{v}</button>
        ))}
        <a href={`/api/admin/submissions?type=${type}&format=csv`} className="adm-btn ml-auto">Exporter CSV</a>
      </div>
      {loading ? <p className="text-sm text-ink/50">Chargement…</p> : rows.length === 0 ? <p className="text-sm text-ink/50">Aucune entrée.</p> : (
        <ul className="space-y-2">
          {rows.map((r) => (
            <li key={r.id} className="bg-white p-4 text-sm ring-1 ring-ink/10">
              <div className="mb-2 flex justify-between gap-4">
                <span className="font-mono text-xs text-ink/50">{new Date(r.createdAt).toLocaleString("fr-FR")}</span>
                <button onClick={() => remove(r.id)} className="text-xs text-red-600 underline">Supprimer</button>
              </div>
              <dl className="grid gap-x-4 gap-y-1 sm:grid-cols-[160px_1fr]">
                {Object.entries(r.data).filter(([k]) => !["consent", "eventId"].includes(k)).map(([k, v]) => (
                  <div key={k} className="contents"><dt className="text-ink/50">{k}</dt><dd className="break-words whitespace-pre-wrap">{v}</dd></div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-6 text-xs text-ink/50">Données personnelles : à conserver selon les durées indiquées dans la politique de confidentialité, puis supprimer.</p>
    </>
  );
}

function EmailTest() {
  const [state, setState] = useState<{ busy?: boolean; ok?: boolean; message?: string }>({});
  return (
    <div className="bg-white p-4 ring-1 ring-ink/10">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="flex-1 font-bold">E-mails automatiques</h2>
        <button className="adm-btn" disabled={state.busy} onClick={async () => {
          setState({ busy: true });
          const r = await fetch("/api/admin/test-email", { method: "POST" })
            .then(async (x) => (x.status === 401 ? { ok: false, message: "Session expirée : rechargez la page et reconnectez-vous." } : x.json()))
            .catch((e) => ({ ok: false, message: `Impossible de joindre le site (${e.message}). Rechargez la page et réessayez.` }));
          setState({ ok: r.ok, message: r.message ?? r.error });
        }}>{state.busy ? "Envoi…" : "Envoyer un e-mail de test"}</button>
      </div>
      {state.message && <p className={`mt-3 text-sm ${state.ok ? "text-forest" : "text-red-600"}`}>{state.ok ? "✓ " : "✕ "}{state.message}</p>}
    </div>
  );
}

export function AdminApp({ initial, counts, formTypes, emails }: { initial: ContentMap; counts: Record<string, number>; formTypes: Record<string, string>; emails: { ready: boolean; hasKey: boolean; sender: string } }) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("dashboard");
  const TABS: [Tab, string][] = [["dashboard", "Tableau de bord"], ["texts", "Textes du site"], ["stats", "Chiffres d'impact"], ["events", "Événements"], ["team", "Équipe"], ["gallery", "Galerie"], ["partners", "Partenaires"], ["news", "Actualités"], ["settings", "Réglages"], ["submissions", "Demandes reçues"]];
  const today = new Date().toISOString().slice(0, 10);
  const checks = [
    { ok: initial.events.some((e) => e.published && e.date >= today), label: "Aucune sortie à venir publiée (le site affiche « prochaines dates bientôt »)", tab: "events" as Tab },
    { ok: initial.team.every((m) => m.photo?.src), label: "Photo(s) de l'équipe à ajouter", tab: "team" as Tab },
    { ok: Boolean(initial.settings.email), label: "E-mail de contact à renseigner", tab: "settings" as Tab },
    { ok: Boolean(initial.settings.helloasso.membershipWidget || initial.settings.helloasso.membershipUrl), label: "HelloAsso adhésion non connecté (message « bientôt » affiché)", tab: "settings" as Tab },
    { ok: Boolean(initial.settings.helloasso.donationWidget || initial.settings.helloasso.donationUrl), label: "HelloAsso don non connecté (message « bientôt » affiché)", tab: "settings" as Tab },
    { ok: Object.values(initial.settings.socials).some(Boolean), label: "Réseaux sociaux non renseignés (icônes masquées)", tab: "settings" as Tab },
    { ok: Boolean(initial.settings.rna && initial.settings.address && initial.settings.host && initial.settings.publicationDirector), label: "Mentions légales : RNA, siège, hébergeur, directeur de publication", tab: "settings" as Tab },
    { ok: emails.ready, label: emails.hasKey ? "E-mails automatiques : renseignez l'e-mail de contact (expéditeur validé dans Brevo)" : "E-mails automatiques non activés (clé Brevo à ajouter dans Vercel, voir README)", tab: (emails.hasKey ? "settings" : "texts") as Tab },
    { ok: Boolean(initial.settings.hero.image.src || initial.settings.hero.video), label: "Photo ou vidéo d'accueil (optionnel)", tab: "settings" as Tab },
  ];
  return (
    <div className="fixed inset-0 z-[90] flex flex-col bg-bone text-ink md:flex-row">
      <aside className="flex shrink-0 flex-col bg-forest text-bone md:w-64">
        <div className="flex items-center justify-between p-5 md:block">
          <p className="display text-2xl">{initial.settings.name}<span className="text-lime">.admin</span></p>
          <a href="/" target="_blank" className="eyebrow text-lime md:mt-2 md:block">Voir le site ↗</a>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:overflow-visible">
          {TABS.map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} className={`shrink-0 px-3 py-2 text-left text-sm ${tab === k ? "bg-lime font-bold text-ink" : "hover:bg-bone/10"}`}>
              {l}{k === "submissions" && ` (${Object.values(counts).reduce((a, b) => a + b, 0)})`}
            </button>
          ))}
        </nav>
        <button onClick={async () => { await fetch("/api/admin/logout", { method: "POST" }); router.refresh(); }} className="mt-auto hidden p-5 text-left text-sm opacity-70 hover:opacity-100 md:block">Se déconnecter</button>
      </aside>
      <main className="flex-1 overflow-y-auto px-6 pb-16">
        <h1 className="display-md pt-8 pb-6">{TABS.find(([k]) => k === tab)?.[1]}</h1>
        {tab === "dashboard" && (
          <div className="max-w-3xl space-y-8">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {Object.entries(formTypes).map(([k, v]) => (
                <button key={k} onClick={() => setTab("submissions")} className="bg-white p-4 text-left ring-1 ring-ink/10">
                  <span className="display block text-4xl">{counts[k] ?? 0}</span><span className="text-xs text-ink/60">{v}</span>
                </button>
              ))}
            </div>
            <EmailTest />
            <div>
              <h2 className="mb-3 font-bold">Avant la mise en ligne</h2>
              <ul className="space-y-2">
                {checks.map((c) => (
                  <li key={c.label} className="flex items-center gap-3 bg-white p-3 text-sm ring-1 ring-ink/10">
                    <span className={`grid h-6 w-6 place-items-center text-xs font-bold ${c.ok ? "bg-lime" : "bg-ink text-bone"}`}>{c.ok ? "✓" : "!"}</span>
                    <span className={c.ok ? "text-ink/40 line-through" : ""}>{c.label}</span>
                    {!c.ok && <button onClick={() => setTab(c.tab)} className="ml-auto text-xs underline">Corriger</button>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
        {tab === "stats" && (
          <ObjectPanel k="stats" initial={initial.stats} schema={STATS_FIELDS}
            intro={<p className="mb-6 border-l-4 border-lime bg-white p-4 text-sm">Ne publiez en mode <strong>results</strong> que des chiffres réellement mesurés. En mode <strong>goals</strong>, le site affiche clairement « Objectifs — pas encore des résultats ».</p>} />
        )}
        {tab === "texts" && <TextsPanel initial={initial.texts} />}
        {tab === "settings" && <ObjectPanel k="settings" initial={initial.settings} schema={SETTINGS_FIELDS} />}
        {(["events", "team", "partners", "news", "gallery"] as const).map((k) => tab === k && <ListPanel key={k} k={k} initial={initial[k] as any[]} />)}
        {tab === "submissions" && <Submissions formTypes={formTypes} />}
      </main>
    </div>
  );
}
