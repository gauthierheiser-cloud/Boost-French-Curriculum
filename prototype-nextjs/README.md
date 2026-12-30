# BOOST 4ÈME (phase 1)

Prérequis : Node 20+, PostgreSQL.

    cp .env.example .env        # puis changer SESSION_SECRET
    npm install
    npx prisma migrate dev --name init
    npm run dev                 # http://localhost:3000
    npm test

Production (Vercel) : définir DATABASE_URL et SESSION_SECRET, exécuter `npx prisma migrate deploy`.

## Choix d'architecture
Exercices générés à partir d'une graine et corrigés côté serveur. CSS simple pour l'instant (Tailwind plus tard).

## Limites
5 types d'exercices numériques. Deux leçons rédigées ; contenu dans lib/content.ts, pas encore en base.
Pas de limitation de débit, de suppression de compte ni d'espace parent : ne pas mettre en ligne en l'état.
