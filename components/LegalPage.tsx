import Link from "next/link";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" className="font-serif text-2xl tracking-tight" aria-label="Cabinio, accueil">
          Cabinio
        </Link>
      </header>
      <main id="contenu" className="mx-auto max-w-3xl px-5 pb-24 pt-10 sm:px-8 md:pt-16">
        <h1 className="font-serif text-4xl leading-tight sm:text-5xl">{title}</h1>
        <p className="mt-3 text-sm text-muted">Dernière mise à jour : {updated}</p>
        <div className="mt-10 space-y-5 [&_a]:text-sapin-deep [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-12 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:leading-snug [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-2">
          {children}
        </div>
        <p className="mt-14 text-sm">
          <Link href="/" className="text-sapin-deep underline underline-offset-4">
            Retour à l’accueil
          </Link>
        </p>
      </main>
    </>
  );
}

/** Champ à compléter : visible, pour ne rien laisser passer inaperçu. */
export function ACompleter({ children }: { children: React.ReactNode }) {
  return (
    <mark className="rounded bg-surligneur px-1.5 py-0.5 text-ink">[À compléter : {children}]</mark>
  );
}
