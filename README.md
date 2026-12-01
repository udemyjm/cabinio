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

## Déploiement (Vercel)

Importer le dépôt, ajouter les deux variables d'environnement, déployer.

## Avant l'ouverture au public

- Compléter la FAQ « confidentialité » avec les faits confirmés (hébergeur, sous-traitants IA, localisation des données).
- Ajouter mentions légales et politique de confidentialité (le formulaire collecte des données personnelles).
