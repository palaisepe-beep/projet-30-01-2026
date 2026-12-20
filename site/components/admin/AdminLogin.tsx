"use client";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

export function AdminLogin({ devHint }: { devHint: boolean }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const password = new FormData(e.currentTarget).get("password");
    const res = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
    setBusy(false);
    if (res.ok) router.refresh();
    else setError((await res.json().catch(() => ({}))).error || "Erreur");
  }
  return (
    <div className="fixed inset-0 z-[90] grid place-items-center bg-forest p-6 text-bone">
      <form onSubmit={submit} className="w-full max-w-sm">
        <p className="eyebrow mb-4 text-lime">Espace d&apos;administration</p>
        <h1 className="display-md mb-10">Connexion</h1>
        <label className="field-label" htmlFor="pw">Mot de passe</label>
        <input id="pw" name="password" type="password" required autoComplete="current-password" className="field mb-6" autoFocus />
        <button disabled={busy} className="btn btn-lime w-full justify-center"><span>{busy ? "…" : "Se connecter"}</span></button>
        {error && <p role="alert" className="mt-4 text-sm text-red-400">{error}</p>}
        {devHint && <p className="mt-8 text-xs opacity-60">Mode développement : mot de passe par défaut « admin-dev-local ». Définissez ADMIN_PASSWORD et SESSION_SECRET en production.</p>}
      </form>
    </div>
  );
}
