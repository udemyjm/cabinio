# Cabinio

Landing page et liste d'attente. Next.js (App Router), TypeScript, Tailwind CSS v4, Supabase.

## Démarrage

```bash
npm install
cp .env.example .env.local   # renseigner les clés Supabase
npm run dev
```

## Supabase

1. Créer un projet, puis exécuter `supabase/schema.sql` dans l'éditeur SQL.
2. Renseigner `SUPABASE_URL` et `SUPABASE_SERVICE_ROLE_KEY` (variables serveur, jamais `NEXT_PUBLIC_`).

## Génération IA

1. Exécuter `supabase/app.sql` puis `supabase/ai.sql`.
2. Créer une clé sur console.groq.com (offre gratuite) et activer « Zero Data Retention » dans Data Controls.
3. Ajouter `GROQ_API_KEY` dans les variables d'environnement, puis redéployer.

Les limites (5 générations par utilisateur et 40 au total sur 24 h, 10 000 caractères de notes) sont dans `lib/ai/config.ts`.

## Déploiement (Vercel)

Importer le dépôt, ajouter les deux variables d'environnement, déployer.

## Avant l'ouverture au public

- Compléter la FAQ « confidentialité » avec les faits confirmés (hébergeur, sous-traitants IA, localisation des données).
- Ajouter mentions légales et politique de confidentialité (le formulaire collecte des données personnelles).
