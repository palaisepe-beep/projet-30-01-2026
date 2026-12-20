"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * Le site ne dépose aucun cookie de mesure d'audience ni publicitaire.
 * Seuls les contenus tiers (carte, modules HelloAsso) sont chargés : ce bandeau informe et mémorise le choix.
 */
export function CookieNotice() {
  const [show, setShow] = useState(false);
  useEffect(() => { setShow(!localStorage.getItem("cookie-notice")); }, []);
  if (!show) return null;
  const close = (v: string) => { localStorage.setItem("cookie-notice", v); setShow(false); };
  return (
    <div role="region" aria-label="Information cookies" className="fixed bottom-4 left-4 right-4 z-[70] max-w-md bg-ink p-5 text-sm text-bone shadow-2xl ring-1 ring-bone/10 sm:right-auto">
      <p className="mb-4 opacity-80">
        Ce site n&apos;utilise ni traceur publicitaire ni mesure d&apos;audience. Les cartes et les modules de paiement HelloAsso sont fournis par des services tiers.{" "}
        <Link href="/confidentialite" className="underline underline-offset-4">En savoir plus</Link>
      </p>
      <div className="flex gap-3">
        <button onClick={() => close("ok")} className="btn btn-lime !py-3"><span>J&apos;ai compris</span></button>
      </div>
    </div>
  );
}
