"use client";
import { useEffect, useState } from "react";

/** Préférence « réduire les animations », lue après hydratation (évite tout décalage serveur/client). */
export function useReduce() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setR(m.matches);
    const on = () => setR(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return r;
}
