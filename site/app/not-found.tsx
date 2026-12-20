import { Button } from "@/components/Button";
import { Topo } from "@/components/Topo";

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-[90svh] items-center overflow-hidden bg-forest text-bone">
      <Topo seed={404} className="absolute inset-0 h-full w-full text-lime" opacity={0.15} />
      <div className="container-x relative">
        <p className="eyebrow text-lime">Erreur 404 — hors parcours</p>
        <h1 className="display-xl mt-6">Tu as pris<br /><span className="text-lime">le mauvais virage.</span></h1>
        <p className="hand mt-6 text-4xl text-bone/70">pas grave, on fait demi-tour ↺</p>
        <div className="mt-10"><Button href="/">Retour au départ</Button></div>
      </div>
    </section>
  );
}
