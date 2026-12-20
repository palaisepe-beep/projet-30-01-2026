"use client";
import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select" | "number" | "date";
  required?: boolean;
  options?: string[];
  placeholder?: string;
  autoComplete?: string;
  full?: boolean;
};

type Props = {
  type: "inscription" | "contact" | "benevole" | "partenariat";
  fields: Field[];
  hidden?: Record<string, string>;
  submitLabel?: string;
  success?: ReactNode;
  tone?: "dark" | "light";
  consentText?: string;
};

export function Form({ type, fields, hidden = {}, submitLabel = "Envoyer", success, tone = "light", consentText }: Props) {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    try {
      const res = await fetch(`/api/forms/${type}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, ...hidden }) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Une erreur est survenue.");
      setState("ok");
    } catch (err) {
      setError((err as Error).message);
      setState("error");
    }
  }

  if (state === "ok")
    return (
      <div role="status" className={`border-l-4 border-lime p-8 ${tone === "dark" ? "bg-bone/5" : "bg-forest text-bone"}`}>
        <p className="display-sm mb-3">C&apos;est noté.</p>
        <div className="opacity-80">{success ?? "Merci ! Nous revenons vers vous très vite."}</div>
      </div>
    );

  return (
    <form onSubmit={onSubmit} className="grid gap-x-8 gap-y-6 sm:grid-cols-2" noValidate={false}>
      {/* Pot de miel anti-spam */}
      <div className="absolute -left-[9999px]" aria-hidden><label>Ne pas remplir<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      {fields.map((f) => (
        <label key={f.name} className={f.full || f.type === "textarea" ? "sm:col-span-2" : ""}>
          <span className="field-label">{f.label}{f.required && " *"}</span>
          {f.type === "textarea" ? (
            <textarea name={f.name} required={f.required} rows={5} placeholder={f.placeholder} className="field resize-y" maxLength={4000} />
          ) : f.type === "select" ? (
            <select name={f.name} required={f.required} className="field" defaultValue="">
              <option value="" disabled>Choisir…</option>
              {f.options?.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
          ) : (
            <input name={f.name} type={f.type ?? "text"} required={f.required} placeholder={f.placeholder} autoComplete={f.autoComplete} className="field" maxLength={300} />
          )}
        </label>
      ))}
      <label className="flex items-start gap-3 text-sm sm:col-span-2">
        <input type="checkbox" name="consent" value="oui" required className="mt-1 h-4 w-4 accent-lime" />
        <span className="opacity-75">
          {consentText ?? "J'accepte que mes données soient utilisées pour traiter ma demande."}{" "}
          <Link href="/confidentialite" className="underline underline-offset-4">Politique de confidentialité</Link>. *
        </span>
      </label>
      <div className="flex flex-wrap items-center gap-6 sm:col-span-2">
        <button type="submit" disabled={state === "sending"} className={`btn ${tone === "dark" ? "btn-lime" : "btn-ink"} disabled:opacity-60`}>
          <span>{state === "sending" ? "Envoi…" : submitLabel}</span>
        </button>
        {state === "error" && <p role="alert" className="text-sm text-red-500">{error}</p>}
      </div>
    </form>
  );
}
