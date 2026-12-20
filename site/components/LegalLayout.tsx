import type { ReactNode } from "react";

export function LegalLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <section className="bg-forest pt-40 pb-16 text-bone">
        <div className="container-x"><h1 className="display-lg">{title}</h1></div>
      </section>
      <section className="bg-bone py-16 md:py-24">
        <div className="container-x prose-asso max-w-3xl">{children}</div>
      </section>
    </>
  );
}
