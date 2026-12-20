"use client";
import { useState, type FormEvent } from "react";

export function Newsletter({ tone = "dark", successText = "Bienvenue dans la meute !" }: { tone?: "dark" | "light"; successText?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const res = await fetch("/api/forms/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, consent: "oui" }) });
    const json = await res.json().catch(() => ({}));
    if (res.ok) setState("ok");
    else { setMsg(json.error || "Erreur"); setState("error"); }
  }
  if (state === "ok") return <p className="hand text-3xl text-lime">{successText}</p>;
  return (
    <form onSubmit={onSubmit} className="w-full">
      <div className={`flex border-b ${tone === "dark" ? "border-bone/40 focus-within:border-lime" : "border-ink/40 focus-within:border-ink"} transition-colors`}>
        <label className="sr-only" htmlFor="nl-email">Adresse e-mail</label>
        <input id="nl-email" type="email" name="email" required placeholder="ton@email.fr" autoComplete="email" className="min-w-0 flex-1 bg-transparent py-4 text-lg outline-none placeholder:opacity-40" />
        <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        <button disabled={state === "sending"} className="eyebrow px-2 font-bold transition hover:text-lime">{state === "sending" ? "…" : "S'abonner →"}</button>
      </div>
      <p className="mt-3 text-xs opacity-50">Une lettre par mois maximum. Désinscription en un clic. {state === "error" && <span className="text-red-400">{msg}</span>}</p>
    </form>
  );
}
