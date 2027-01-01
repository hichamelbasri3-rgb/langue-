# Lecteur arabe

Une application pour lire des livres en arabe quand on parle français. On touche un mot : sa traduction dans la phrase s'affiche ; sa racine, son wazn (schème) et leur sens viennent à la demande.

## Fonctions

- **Lecture** : glisser pour tourner les pages (la suivante arrive par la gauche, comme dans un livre arabe), sommaire, signets, recherche sans tenir compte des voyelles, lecture plein écran en touchant la marge.
- **Affichage** : taille du texte, trois écritures, interligne, et cinq fonds de lecture : livre classique (cadre enluminé), parchemin, blanc, vert d'eau, nuit étoilée, ou celui du téléphone.
- **Fiche d'un mot** : au toucher, la traduction seule (une demande à Claude). « Afficher l'analyse sarf » ajoute la racine et le wazn : analyse, relecture, puis un contrôle sans IA (la racine mise dans le wazn doit redonner le mot), qui affiche un doute sinon ; mots de même racine déjà rencontrés ; traduction de la phrase.
- **Voyelles** : page par page, à la demande. Deux lectures séparées, seules les voyelles communes sont mises. Les voyelles du livre ne changent pas et ont leur couleur. Rien n'est ajouté entre ﴿ ﴾.
- **Banque de mots** : drapeau pour enregistrer, mots cliquables avec un court passage du livre traduit et le retour à la page, révision espacée (réglages classiques d'Anki), recherche, filtres, export CSV.
- **Sarf et wazn** : 63 leçons classées par type (sens, famille, 5 exemples), où se rangent les mots enregistrés, 7 leçons sur les verbes selon leur racine (faible, redoublée, hamzée…), les 6 conjugaisons du verbe simple, et une fiche pour les mots-outils.
- **Ajouter un livre** : depuis un PDF, des photos ou un texte. Chaque page est lue deux fois, les différences et les mots peut-être oubliés sont signalés, une page illisible est refusée. Le livre reste sur l'appareil.
- **Progrès** : objectif de pages par jour, série de jours, semaine, réussite aux révisions.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html`, `style.css`, `app.js` | l'application |
| `srs.js` | règles de la révision espacée |
| `suivi.js` | activité, fusion entre appareils, recherche, export |
| `wazn.js` | leçons de sarf et classement des mots |
| `voyelles.js` | comparaison des deux lectures de voyelles |
| `pdf/` | PDF.js 4.10.38 (Mozilla, licence Apache 2.0), pour ouvrir les PDF |
| `essai.js` | fiches déjà prêtes du texte d'essai |
| `livres.json`, `livres/` | catalogue et textes |

## Ajouter un livre au dépôt

1. Mettre le texte dans `livres/<id>.txt`. `# titre arabe | titre français` ouvre un chapitre, `## titre` un sous-titre.
2. Ajouter une entrée dans `livres.json` (`id`, `titre`, `fr`, `auteur`, `fond`, `fichier`).

## Où elle fonctionne

L'application est faite pour s'ouvrir dans Claude : l'analyse des mots, la traduction des phrases et la sauvegarde sur le compte passent par lui. Ouverte ailleurs (`python3 -m http.server`), elle garde la lecture, le texte d'essai et la banque de mots sur l'appareil, sans analyse de nouveaux mots.

## Tests

```
node tests/unites.js
node tests/ui.js <dossier des captures> [dark]   # demande Playwright
```
