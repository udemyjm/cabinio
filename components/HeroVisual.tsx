/**
 * Visuel du hero : des notes en vrac dont les points clés se surlignent,
 * puis le brouillon de compte rendu qui s'en dégage. Exemple fictif.
 */
export function HeroVisual() {
  return (
    <figure className="relative m-0">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-4 -inset-y-6 -z-10 rounded-[2.5rem] bg-abricot/60 sm:-inset-x-8"
      />
      <div
        aria-hidden="true"
        className="relative grid gap-5 md:grid-cols-[1fr_1.1fr] md:items-start md:gap-0"
      >
        {/* Notes en vrac */}
        <div className="relative z-10 rounded-md border border-line bg-[#fffdf6] p-5 text-[0.95rem] leading-7 shadow-[0_10px_24px_-18px_rgba(42,34,29,0.4)] md:-mr-6 md:mt-10 md:-rotate-[1.8deg]">
          <p className="mb-3 text-sm text-muted">Notes prises pendant l’entretien</p>
          <p className="font-medium">
            rdv <span className="mark" style={{ ["--d" as string]: "0.5s" }}>M. Durand, 14h</span> – litige
            bail commercial
          </p>
          <p>
            loyers impayés depuis sept.{" "}
            <span className="mark" style={{ ["--d" as string]: "0.9s" }}>mise en demeure ?</span>
          </p>
          <p>
            pièces : bail, <span className="mark" style={{ ["--d" as string]: "1.3s" }}>3 derniers appels de loyer</span>
          </p>
          <p>
            honoraires à confirmer… lui renvoyer la lettre de mission
          </p>
          <p className="text-muted">appeler le bailleur avant vendredi ?</p>
        </div>

        {/* Compte rendu propre */}
        <div className="relative rounded-lg border border-line bg-white p-6 shadow-[0_18px_40px_-24px_rgba(42,34,29,0.4)] sm:p-7 md:pl-10">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <p className="font-serif text-xl leading-tight">Compte rendu de rendez-vous</p>
            <span className="rounded-full bg-sapin-soft px-3 py-1 text-xs font-medium text-sapin-deep">
              Brouillon à relire
            </span>
          </div>
          <dl className="space-y-3 text-[0.95rem] leading-relaxed">
            <div className="doc-line" style={{ ["--d" as string]: "1.5s" }}>
              <dt className="font-medium">Objet</dt>
              <dd className="text-muted">Litige relatif au bail commercial, entretien avec M. Durand.</dd>
            </div>
            <div className="doc-line" style={{ ["--d" as string]: "1.8s" }}>
              <dt className="font-medium">Points abordés</dt>
              <dd className="text-muted">Loyers impayés depuis septembre ; opportunité d’une mise en demeure.</dd>
            </div>
            <div className="doc-line" style={{ ["--d" as string]: "2.1s" }}>
              <dt className="font-medium">Pièces à fournir</dt>
              <dd className="text-muted">Bail ; trois derniers appels de loyer.</dd>
            </div>
            <div className="doc-line" style={{ ["--d" as string]: "2.4s" }}>
              <dt className="font-medium">Suites</dt>
              <dd className="text-muted">Envoi de la lettre de mission ; contact du bailleur avant vendredi.</dd>
            </div>
          </dl>
        </div>
      </div>
      <figcaption className="mt-5 text-sm text-muted">
        Exemple fictif : des notes en vrac deviennent un brouillon de compte rendu, que vous relisez et validez.
      </figcaption>
    </figure>
  );
}
