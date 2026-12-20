/** Symbole RUN FOR CLEAN : une feuille traversée par un tracé GPS (couleur = currentColor). Fichiers téléchargeables : /public/brand. */
export function Mark({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} fill="currentColor">
      {title ? <title>{title}</title> : null}
      <path d="M1.71,98.80c-10.16,-52.57 25.35,-89.56 93.69,-98.12l-31.46,42.83l-13.84,4.61c-0.90,0.27 -1.66,0.89 -2.13,1.69l-10.20,16.70l-14.49,3.62c-1.67,0.38 -2.92,1.88 -2.92,3.67c0,2.07 1.68,3.76 3.76,3.76c0.34,0 0.67,-0.04 0.99,-0.13l15.90,-3.97c1.02,-0.23 1.89,-0.88 2.41,-1.76l10.29,-16.84l13.67,-4.55c0.79,-0.24 1.47,-0.74 1.95,-1.40l30.66,-41.74c-4.86,60.56 -43.50,96.99 -98.28,91.65z" />
    </svg>
  );
}
