# Portfolio — Maxime Barbier, Data Scientist Machine Learning

Site statique (HTML, CSS, JavaScript sans dépendance) publié sur GitHub Pages :
<https://maximebarbier01.github.io/>

Projet 13 du parcours OpenClassrooms Data Scientist Machine Learning.

## Contenu

| Chemin | Rôle |
|---|---|
| `index.html` | Page unique : accueil, à propos, projet phare, compétences, carte mentale, projets, parcours, contact |
| `assets/css/styles.css` | Styles, thème clair/sombre, contrastes WCAG AA |
| `assets/js/main.js` | Menu mobile, thème, filtres de projets (le site reste lisible sans JavaScript) |
| `assets/pdf/` | CV et livrables sans dépôt GitHub (P2, P11) |
| `carte_mentale/` | Grille d'auto-évaluation et carte mentale (Markdown, importée dans Xmind) |

## Aperçu en local

```bash
python3 -m http.server 8000
```

Puis ouvrir <http://localhost:8000>.

## Choix

- Aucune ressource externe (polices système), aucun cookie, aucune mesure d'audience.
- Accessibilité : lien d'évitement, navigation au clavier, `aria-pressed` sur les filtres,
  textes alternatifs, respect de `prefers-reduced-motion` et `prefers-color-scheme`.
