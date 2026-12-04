import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/Button";
import { HeroVisual } from "@/components/HeroVisual";
import { IconCompteRendu, IconCourriers, IconMail } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { description, siteName, siteUrl } from "@/lib/site";
import { btnPrimary } from "@/lib/ui";

const steps = [
  {
    title: "Collez vos notes",
    text: "Telles quelles : abréviations, phrases en suspens, ordre dispersé. Pas de mise en forme à prévoir.",
  },
  {
    title: "Choisissez le document",
    text: "Compte rendu, mail de suivi ou courrier type : Cabinio prépare le brouillon à partir de vos notes.",
  },
  {
    title: "Relisez, corrigez, envoyez",
    text: "Le brouillon est à vous : vous ajustez, vous validez, puis vous l’envoyez depuis vos propres outils.",
  },
];

const features = [
  {
    title: "Compte rendu de rendez-vous en un clic",
    text: "Vos notes deviennent un compte rendu structuré : objet, points abordés, pièces à fournir, suites à donner.",
    wide: true,
    Icon: IconCompteRendu,
  },
  {
    title: "Mail de suivi client",
    Icon: IconMail,
    text: "Un message clair, dans un ton adapté à votre cabinet, qui reprend ce qui a été convenu avec le client.",
  },
  {
    title: "Bibliothèque de courriers types",
    Icon: IconCourriers,
    text: "Lettre de mission, relance d’honoraires, demande de pièces : des modèles à adapter au dossier, plutôt qu’une page blanche.",
  },
];

const faq = [
  {
    q: "Que produit exactement Cabinio ?",
    a: "À partir des notes que vous collez, Cabinio prépare des brouillons : un compte rendu de rendez-vous, un mail de suivi et des courriers types (lettre de mission, relance d’honoraires, demande de pièces). Vous restez maître du contenu et de l’envoi.",
  },
  {
    q: "Dois-je relire les documents avant de les envoyer ?",
    a: "Oui, toujours. Les documents générés sont des brouillons que vous devez relire, corriger et valider. Ils ne constituent ni un avis juridique ni un conseil comptable, et ne remplacent pas votre jugement professionnel. Vous restez seul responsable de ce que vous envoyez.",
  },
  {
    q: "Qu’en est-il de la confidentialité de mes données ?",
    a: "Vos notes sont des informations sensibles et nous les traitons comme telles. Cabinio est en cours de lancement : nous ne revendiquons à ce jour aucune certification ni aucune conformité particulière, et les conditions précises de traitement et d’hébergement seront détaillées avant l’ouverture. D’ici là, il vous appartient de juger si un outil tiers convient à vos obligations de secret professionnel, et de ne pas y coller d’informations que vous ne pouvez pas y confier.",
  },
  {
    q: "Comment rejoindre Cabinio ?",
    a: "L’accès se fait par une liste d’attente. Laissez votre adresse e-mail professionnelle et votre profession : nous vous écrirons à l’ouverture. Deux formules sont prévues, toutes taxes comprises : 30 € par mois, ou 5 € par compte rendu.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: siteName,
      url: siteUrl,
      description,
      applicationCategory: "BusinessApplication",
      inLanguage: "fr",
      offers: [
        { "@type": "Offer", name: "Abonnement mensuel", price: "30", priceCurrency: "EUR" },
        { "@type": "Offer", name: "Compte rendu à l’unité", price: "5", priceCurrency: "EUR" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" className="font-serif text-2xl tracking-tight" aria-label="Cabinio, accueil">
          Cabinio
        </Link>
        <nav aria-label="Accès" className="flex items-center gap-1 sm:gap-3">
          <Link
            href="/inscription"
            className="rounded-md px-3 py-2 text-sm font-medium text-sapin-deep underline decoration-sapin/40 underline-offset-4 hover:decoration-sapin"
          >
            Liste d’attente
          </Link>
          {process.env.APP_ENABLED === "true" && (
            <Link href="/connexion" className={btnPrimary}>
              Connexion
            </Link>
          )}
        </nav>
      </header>

      <main id="contenu">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 md:pb-28 md:pt-16">
          <div className="max-w-3xl">
            <h1 className="font-serif text-[2.6rem] leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
              Votre rendez-vous terminé, votre compte rendu déjà écrit.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted sm:text-xl">
              Cabinio s’adresse aux avocats et aux experts-comptables, indépendants ou en petit cabinet :
              vous collez vos notes, vous relisez, vous envoyez.
            </p>
            <div className="mt-9">
              <ButtonLink href="/inscription">Rejoindre la liste d’attente</ButtonLink>
            </div>
          </div>
          <div className="mt-14 md:mt-20">
            <HeroVisual />
          </div>
        </section>

        {/* Problème */}
        <Reveal as="section" className="border-t border-line bg-white" aria-labelledby="probleme">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 pb-12 pt-20 sm:px-8 md:grid-cols-[1fr_1.2fr] md:gap-16 md:pb-16 md:pt-28">
            <h2 id="probleme" className="font-serif text-3xl leading-tight sm:text-4xl">
              Le rendez-vous se termine. La rédaction commence.
            </h2>
            <div className="max-w-xl space-y-5 text-lg">
              <p>
                Il reste des notes prises à la hâte, un compte rendu à écrire, un client à relancer, une
                lettre de mission à adapter. Ce travail est nécessaire, mais il arrive toujours au
                moment où le dossier suivant attend déjà.
              </p>
              <p className="text-muted">
                Cabinio prend en charge la première version de ces écrits, pour que vous consacriez votre
                attention à ce qui demande votre expertise : relire, corriger, décider.
              </p>
            </div>
          </div>
          <div className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 md:pb-28">
            <Image
              src="/images/dossiers.jpg"
              alt="Deux mains posées sur des dossiers papier à relire, sur une table de réunion"
              width={1800}
              height={960}
              sizes="(min-width: 1152px) 1104px, calc(100vw - 40px)"
              className="h-auto w-full rounded-2xl object-cover"
            />
          </div>
        </Reveal>

        {/* Solution en 3 étapes */}
        <Reveal as="section" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28" aria-labelledby="etapes">
          <h2 id="etapes" className="max-w-2xl font-serif text-3xl leading-tight sm:text-4xl">
            De vos notes à un brouillon prêt à relire, en trois étapes.
          </h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t-2 border-abricot-deep/50 pt-5">
                <p
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-abricot font-serif text-2xl text-abricot-deep"
                  aria-hidden="true"
                >
                  {i + 1}
                </p>
                <h3 className="mt-3 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        {/* Fonctionnalités */}
        <Reveal as="section" className="bg-sapin-soft" aria-labelledby="fonctions">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
            <h2 id="fonctions" className="max-w-2xl font-serif text-3xl leading-tight sm:text-4xl">
              Ce que Cabinio prépare pour vous
            </h2>
            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {features.map((f) => (
                <article
                  key={f.title}
                  className={`rounded-2xl border border-sapin/15 bg-white p-7 sm:p-8 ${
                    f.wide ? "md:col-span-2" : ""
                  }`}
                >
                  <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-abricot text-abricot-deep">
                    <f.Icon className="h-7 w-7" />
                  </span>
                  <h3 className="font-serif text-2xl leading-snug">{f.title}</h3>
                  <p className="mt-3 max-w-2xl text-muted">{f.text}</p>
                </article>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Prix */}
        <Reveal as="section" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28" aria-labelledby="prix">
          <div className="grid gap-10 md:grid-cols-[1fr_1fr] md:items-center md:gap-16">
            <div>
              <h2 id="prix" className="font-serif text-3xl leading-tight sm:text-4xl">
                Deux façons de payer, à vous de choisir.
              </h2>
              <p className="mt-5 max-w-md text-lg text-muted">
                Un abonnement mensuel, ou un paiement à chaque compte rendu. Les prix sont indiqués toutes
                taxes comprises. L’accès s’ouvre par la liste d’attente.
              </p>
            </div>
            <div className="rounded-lg border border-ink bg-white p-8 sm:p-10">
              <p className="font-serif text-6xl leading-none">
                30&nbsp;€
                <span className="ml-2 font-sans text-lg text-muted">par mois, TTC</span>
              </p>
              <p className="mt-2 text-muted">Abonnement mensuel.</p>
              <ul className="mt-8 space-y-3">
                {["Comptes rendus de rendez-vous", "Mails de suivi client", "Bibliothèque de courriers types"].map(
                  (item) => (
                    <li key={item} className="flex gap-3">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        className="mt-1.5 h-5 w-5 flex-none text-sapin"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M4 10.5l4 4 8-9" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ),
                )}
              </ul>
              <p className="mt-8 border-t border-line pt-6">
                <span className="font-serif text-3xl">5&nbsp;€</span>{" "}
                <span className="text-muted">TTC par compte rendu, sans abonnement.</span>
              </p>
              <div className="mt-9">
                <ButtonLink href="/inscription">Rejoindre la liste d’attente</ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>

        {/* FAQ */}
        <Reveal as="section" className="border-t border-line bg-white" aria-labelledby="faq">
          <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8 md:py-28">
            <h2 id="faq" className="font-serif text-3xl leading-tight sm:text-4xl">
              Questions fréquentes
            </h2>
            <div className="mt-10 divide-y divide-line border-y border-line">
              {faq.map((item) => (
                <details key={item.q} className="group py-1">
                  <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-6 py-4 text-lg font-medium">
                    {item.q}
                    <span
                      aria-hidden="true"
                      className="flex-none text-2xl leading-none text-sapin transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-5 text-muted">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Appel final */}
        <Reveal as="section" className="bg-ink text-white" aria-labelledby="final">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
            <h2 id="final" className="max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">
              Le prochain compte rendu, c’est Cabinio qui l’écrit.
            </h2>
            <p className="mt-5 max-w-xl text-lg text-white/75">
              Laissez votre adresse : nous vous écrirons à l’ouverture.
            </p>
            <div className="mt-9">
              <ButtonLink href="/inscription" variant="light">
                Rejoindre la liste d’attente
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </main>

      <footer className="mx-auto max-w-6xl px-5 py-10 text-sm text-muted sm:px-8">
        <p className="max-w-3xl">
          Les documents générés par Cabinio sont des brouillons que le professionnel doit relire et valider
          avant tout usage. Ils ne constituent pas un avis juridique ou comptable.
        </p>
        <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
          <span>© {new Date().getFullYear()} Cabinio</span>
          <Link href="/mentions-legales" className="underline underline-offset-4">
            Mentions légales
          </Link>
          <Link href="/confidentialite" className="underline underline-offset-4">
            Politique de confidentialité
          </Link>
        </p>
      </footer>

      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
