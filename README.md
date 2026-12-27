# Lecteur arabe

Une application pour lire des livres en arabe quand on parle français. On touche un mot : sa traduction dans la phrase, sa racine, son wazn (schème) et leur sens s'affichent.

## Fonctions

- **Lecture** : glisser pour tourner les pages (la suivante arrive par la gauche, comme dans un livre arabe), sommaire, signets, recherche sans tenir compte des voyelles, lecture plein écran en touchant la marge.
- **Affichage** : taille du texte, trois écritures, interligne, fond clair, sépia ou nuit.
- **Fiche d'un mot** : analyse en contexte par Claude, puis deuxième lecture de vérification ; mots de même racine déjà rencontrés ; traduction de la phrase.
- **Banque de mots** : drapeau pour enregistrer, révision espacée (réglages classiques d'Anki), recherche, filtres, export CSV.
- **Progrès** : objectif de pages par jour, série de jours, semaine, réussite aux révisions.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html`, `style.css`, `app.js` | l'application |
| `srs.js` | règles de la révision espacée |
| `suivi.js` | activité, fusion entre appareils, recherche, export |
| `essai.js` | fiches déjà prêtes du texte d'essai |
| `livres.json`, `livres/` | catalogue et textes |

## Ajouter un livre

1. Mettre le texte dans `livres/<id>.txt`. `# titre arabe | titre français` ouvre un chapitre, `## titre` un sous-titre.
2. Ajouter une entrée dans `livres.json` (`id`, `titre`, `fr`, `auteur`, `fond`, `fichier`).

## Où elle fonctionne

L'application est faite pour s'ouvrir dans Claude : l'analyse des mots, la traduction des phrases et la sauvegarde sur le compte passent par lui. Ouverte ailleurs (`python3 -m http.server`), elle garde la lecture, le texte d'essai et la banque de mots sur l'appareil, sans analyse de nouveaux mots.

## Tests

```
node tests/unites.js
node tests/ui.js <dossier des captures> [dark]   # demande Playwright
```
