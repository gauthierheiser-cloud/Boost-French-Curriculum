# BOOST — révisions de la 6ème à la Terminale

Site de révision en français : cours, flashcards, quiz à choix multiple, défi chrono, jeu des paires et évaluations notées sur 20, avec XP, niveaux, série de jours et badges.

**Matières** : mathématiques, physique-chimie, français, SVT, histoire, de la 6ème à la Terminale (selon les niveaux).

## Utiliser le site

Ouvre `index.html` dans un navigateur : c'est une page unique, sans installation. La progression est enregistrée dans le navigateur (localStorage) ; elle ne suit pas l'élève d'un appareil à l'autre.

Pour une copie 100 % hors ligne (sans la police Google) :

```
python3 sources/make_local.py index.html index-hors-ligne.html
```

## Contenu du dépôt

- `index.html` : le site (HTML, CSS et JavaScript dans un seul fichier).
- `myuniverse.html` : le jeu de civilisation MyUniverse, ouvert dans le site.
- `sources/` : les données qui ont servi à le construire.
  - `data/` : cours détaillés de français, SVT et histoire (`fr`, `svt`, `hist`, en `.py` et `.json`).
  - `qs/` : banques de questions à choix multiple ajoutées aux chapitres.
  - `rich.tpl.js` : script qui affiche les cours détaillés dans les fiches.
  - `parse.py`, `patchq.py` : outils qui ajoutent les questions dans `index.html`.
- `prototype-nextjs/` : premier prototype Next.js, Prisma et PostgreSQL (phases 1 et 2). **Non testé** : le client Prisma n'a pas pu être généré. Il est conservé pour mémoire, le site actuel est `index.html`.

## Limites à connaître

- Le découpage en chapitres et les contenus (cours, questions, dates) ont été rédigés sans comparaison ligne à ligne avec les programmes officiels : à vérifier avec les manuels.
- Les cours de maths et de physique-chimie viennent d'une autre source de travail et ne sont pas dans `sources/`.
- Pas de comptes, d'espace parent, de coach IA ni de PDF dans la version actuelle.

## Important : deux fichiers à garder ensemble

`index.html` ouvre le jeu MyUniverse depuis `myuniverse.html`. Les deux fichiers doivent rester dans le même dossier (sur Netlify, GitHub Pages ou en local), sinon le jeu affiche une page introuvable.
