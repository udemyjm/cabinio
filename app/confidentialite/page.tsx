import type { Metadata } from "next";
import Link from "next/link";
import { ACompleter, LegalPage } from "@/components/LegalPage";
import { aiEnabled } from "@/lib/ai/config";
import { contactEmail } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Comment Cabinio traite les données de la liste d’attente.",
  alternates: { canonical: "/confidentialite" },
  robots: { index: false, follow: true },
};

export default function Confidentialite() {
  const ai = aiEnabled();
  return (
    <LegalPage title="Politique de confidentialité" updated="4 décembre 2026">
      <p>
        Cette page explique quelles données le site Cabinio collecte, pourquoi, et comment exercer vos
        droits. Elle concerne la liste d’attente et l’espace compte (dossiers et documents).
      </p>

      <h2>Responsable du traitement</h2>
      <p>
        <ACompleter>dénomination ou nom de l’éditeur</ACompleter>, joignable à l’adresse{" "}
        <a href={`mailto:${contactEmail}`}>{contactEmail}</a> (adresse provisoire). Les coordonnées complètes
        figurent dans les <Link href="/mentions-legales">mentions légales</Link>.
      </p>

      <h2>Données collectées</h2>
      <p>Si vous rejoignez la liste d’attente :</p>
      <ul>
        <li>votre adresse e-mail ;</li>
        <li>votre profession (avocat, expert-comptable ou autre) ;</li>
        <li>la date de votre inscription.</li>
      </ul>
      <p>Si vous créez un compte :</p>
      <ul>
        <li>votre adresse e-mail et votre mot de passe, gérés par le service d’authentification de Supabase ;</li>
        <li>les dossiers, notes et documents que vous enregistrez vous-même dans votre espace.</li>
      </ul>
      <p>
        Aucune autre donnée n’est demandée. Le site n’utilise ni cookies de suivi, ni outil de mesure
        d’audience, ni publicité. Seuls les cookies nécessaires à votre connexion sont déposés lorsque vous
        vous connectez.
      </p>

      <h2>Pourquoi ces données</h2>
      <p>
        Pour vous prévenir de l’ouverture de Cabinio (liste d’attente), et pour vous permettre de vous
        connecter et de retrouver vos dossiers et documents (compte). Elles ne sont ni vendues, ni cédées à
        des fins commerciales.
      </p>

      <h2>Base légale</h2>
      <p>
        Votre demande d’inscription à la liste d’attente, et, pour le compte, la fourniture du service que
        vous demandez en le créant.
      </p>

      <h2>Destinataires et hébergement</h2>
      <p>
        Les données sont accessibles à l’éditeur et à ses prestataires techniques : Vercel Inc.
        (hébergement du site), Supabase, Inc. (base de données){ai && " et Groq, Inc. (génération des brouillons)"}. Ces prestataires peuvent traiter des
        données en dehors de l’Union européenne ; les garanties applicables sont précisées avant l’ouverture
        du service. <ACompleter>région de la base Supabase et garanties de transfert</ACompleter>
      </p>

      <h2>Durée de conservation</h2>
      <p>
        Liste d’attente : votre adresse est conservée jusqu’à l’ouverture du service, puis au plus{" "}
        <ACompleter>durée à confirmer, par exemple 3 ans</ACompleter> après notre dernier échange, sauf
        demande de suppression de votre part.
      </p>
      <p>
        Compte : vos dossiers et documents sont conservés jusqu’à ce que vous les supprimiez. C’est vous qui
        décidez : vous pouvez supprimer un document, un dossier entier ou votre compte depuis votre espace, et
        la suppression est définitive.
      </p>

      <h2>Vos droits</h2>
      <p>
        Vous pouvez demander l’accès à vos données, leur rectification, leur effacement, la limitation de
        leur traitement, ou vous opposer à leur traitement, en écrivant à{" "}
        <a href={`mailto:${contactEmail}`}>{contactEmail}</a>. Vous pouvez aussi introduire une réclamation
        auprès de la CNIL (cnil.fr).
      </p>

      <h2>Notes de rendez-vous et données de vos clients</h2>
      <p>
        Les notes que vous enregistrez sont stockées dans la base de données Supabase et rattachées à votre
        compte : des règles d’accès font que chaque utilisateur ne voit que ses propres données. L’éditeur
        dispose toutefois d’un accès technique d’administration à la base.
        {!ai &&
          " À ce jour, la génération automatique de documents n’est pas disponible et vos notes ne sont envoyées à aucun service d’intelligence artificielle ; cette page sera mise à jour avant tout changement."}
      </p>
      {ai && (
        <>
          <h2>Génération par intelligence artificielle</h2>
          <p>
            Uniquement lorsque vous cliquez sur « Générer le brouillon », le nom du dossier, le titre du
            document, son type et vos notes sont transmis à Groq, Inc., qui exécute un modèle de langage et
            renvoie le brouillon. Groq indique ne pas utiliser ces contenus pour entraîner des modèles et ne
            pas les conserver par défaut ; des journaux peuvent toutefois être conservés jusqu’à 30 jours pour
            la fiabilité du service ou la lutte contre les abus. Les données conservées par Groq sont
            hébergées aux États-Unis.
          </p>
          <p>
            Cabinio enregistre seulement la date de chaque génération, rattachée à votre compte, pour
            appliquer une limite quotidienne.
          </p>
        </>
      )}
      <p>
        N’enregistrez que des informations que vous êtes autorisé à confier à un outil tiers : vous restez
        responsable de vos obligations de secret professionnel. Le site ne revendique à ce jour aucune
        certification ni aucune conformité particulière au secret professionnel.
      </p>
    </LegalPage>
  );
}
