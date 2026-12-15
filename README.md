# Portfolio d'Anita Rakotoarisoa

Mon portfolio de développeuse full-stack : mes projets, mes compétences, mon parcours et mes contacts, sur une seule page.

**Site en ligne :** à venir

## Stack

- [Next.js](https://nextjs.org) (App Router), page générée statiquement
- TypeScript en mode strict
- Tailwind CSS
- Déploiement prévu sur Vercel

## Lancer le projet en local

Prérequis : Node.js 20.9 ou plus récent.

```bash
npm install
npm run dev
```

Le site est ensuite disponible sur http://localhost:3000.

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm start` | Sert le build de production |
| `npm run lint` | Vérification ESLint |
| `npm run typecheck` | Vérification des types |

## Organisation

```
src/
  app/          page, métadonnées, styles globaux, image Open Graph
  components/
    layout/     en-tête et pied de page
    sections/   une section de la page par fichier
    ui/         composants réutilisables
  data/         contenu du site
  lib/          configuration (URL du site, CV)
  types/        types des données
```

Le contenu est séparé de l'affichage : pour modifier un projet ou une compétence, il suffit d'éditer `src/data/profile.ts`.

Le bouton « Télécharger mon CV » s'affiche dès que le fichier `public/cv.pdf` existe au moment du build.

## Images

Le code des projets professionnels est privé : les photos illustrent leur contexte, ce ne sont pas des captures des applications, sauf pour linkystar.com qui est un site public. Les photos viennent de Wikimedia Commons et ont été redimensionnées et recadrées. L'auteur et la licence sont indiqués sous chaque photo.

## Choix de conception

L'itinéraire de l'accueil reprend l'idée d'une tournée de livraison, en référence au projet Mains Solidaires : il résume ma façon de travailler, du terrain à la mise en production. Son animation est désactivée pour les personnes qui ont demandé à réduire les mouvements.
