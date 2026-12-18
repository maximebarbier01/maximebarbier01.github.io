# Grille d'auto-évaluation

> Version 2 (18/12/2026) : proposition d'après les dépôts, corrigée par Maxime (analyse exploratoire,
> SQL/SAS, travail en équipe, anglais).

## Échelle

| Niveau | Affichage | Signification |
|---|---|---|
| 1 | ●○○○○ | Notions : je sais ce que c'est, je ne l'ai pas pratiqué sur un projet |
| 2 | ●●○○○ | Guidé : pratiqué une fois, en suivant un tutoriel ou un cadre fourni |
| 3 | ●●●○○ | Autonome sur un cas standard |
| 4 | ●●●●○ | Autonome sur un cas réel, je justifie mes choix et j'en connais les limites |
| 5 | ●●●●● | Référent : je pourrais former quelqu'un ou arbitrer pour une équipe |

Le niveau 5 est réservé aux compétences pratiquées au quotidien en entreprise, avec des preuves
concrètes (analyse exploratoire, SQL/SAS).

## A. Compétences techniques

| Compétence | Outils | Niveau proposé | Preuves (projets) | Axe de progrès |
|---|---|---|---|---|
| Python et qualité du code | Poetry, ruff, black, pytest | 4 ●●●●○ | 130 tests sur Puls-Events, 29 sur Home Credit ; CI sur 4 projets | Typage (mypy), couverture mesurée partout |
| Analyse exploratoire et statistiques | pandas, polars, statsmodels, pingouin, missingno | 5 ●●●●● | Alternance (analyses de campagnes, de produits et services) ; Seattle, TechNova | — |
| Préparation des données et feature engineering | pandas, scikit-learn pipelines | 4 ●●●●○ | Home Credit (agrégation multi-tables sans fuite de cible), Seattle | — |
| ML supervisé tabulaire | scikit-learn, XGBoost, LightGBM, CatBoost | 4 ●●●●○ | Seattle, TechNova, Home Credit, Agritech | — |
| Optimisation et validation | Optuna, validation croisée stratifiée, imbalanced-learn, seuil métier | 4 ●●●●○ | Home Credit (seuil minimisant le coût métier), Agritech (31 essais MLflow) | — |
| Interprétabilité | SHAP | 3 ●●●○○ | TechNova | Expliquer un modèle à un public non technique |
| Non supervisé et semi-supervisé | clustering, UMAP, labels faibles | 3 ●●●○○ | BrainScan | — |
| Deep learning et vision | PyTorch, TensorFlow/Keras, embeddings pré-entraînés | 2 ●●○○○ | BrainScan (extraction d'embeddings), Seattle (Keras) | Entraîner et fine-tuner un réseau soi-même |
| NLP, LLM et RAG | LangChain, FAISS, sentence-transformers, API Mistral, prompting | 4 ●●●●○ | Puls-Events v1 et v2, SportSee | Reranking, recherche hybride |
| Évaluation de LLM | Ragas, LLM juge, contrôle sans juge, jeux de test figés | 4 ●●●●○ | SportSee, Puls-Events v2 (baseline, 3 exécutions, relecture des verdicts) | Significativité statistique avec peu d'exécutions |
| Agents et sortie structurée | Pydantic AI, outil SQL (NL → SQL) | 3 ●●●○○ | SportSee | — |
| SQL et SAS | SQL, SAS ; PostgreSQL, SQLAlchemy, SQLite | 5 ●●●●● | Alternance, au quotidien : analyses de campagnes et de produits, préparation de jeux d'entraînement, ciblage client avancé ; Futurisys, Home Credit, SportSee | — |
| API et déploiement de modèles | FastAPI, Pydantic, Docker | 4 ●●●●○ | Futurisys, Home Credit, Puls-Events, Agritech | — |
| MLOps | MLflow (suivi, registre), ONNX, GitHub Actions CI/CD, suivi de la dérive, observabilité (Pydantic Logfire) | 3 ●●●○○ | Home Credit (dérive des données, tableau de bord de monitoring), Agritech, Puls-Events (index reconstruit chaque nuit), SportSee (traces de chaque question avec Logfire) | Monitoring sur une vraie production, réentraînement déclenché par la dérive |
| Démos et interfaces | Streamlit, Hugging Face Spaces | 3 ●●●○○ | Agritech, Puls-Events (démo publique) | — |
| Visualisation | **Plotly** (graphiques interactifs), matplotlib, seaborn, altair | 4 ●●●●○ | Seattle, Agritech, tous les projets d'analyse | Tableaux de bord interactifs |

## B. Conduite de projet (compétences évaluées par le projet 13)

| Compétence | Niveau proposé | Preuves | Axe de progrès |
|---|---|---|---|
| Recueillir les besoins métier et analyser le contexte | 3 ●●●○○ | Puls-Events v2 (`besoins.md`, parties prenantes) ; Agritech | Recueil auprès de vrais utilisateurs (ici, scénario fictif) |
| Auditer une solution data | 4 ●●●●○ | SportSee (audit du prototype) ; Puls-Events v2 (baseline v1 remesurée avant toute amélioration) | — |
| Identifier une solution technique | 4 ●●●●○ | Puls-Events v2 (options comparées, registre D1–D22) | — |
| Appui à la décision | 3 ●●●○○ | Registre des décisions, seuils fixés avant les essais (D9) | Présenter un arbitrage à un décideur non technique |
| Piloter délais, coûts, livrables, performance | 3 ●●●○○ | Journal de projet, plafond de 10 €, coûts réels relevés | Temps passé non relevé en séance ; fins de phase non estimées |
| Gestion de version | 4 ●●●●○ | Git flow (feature / release / hotfix), tags, PR | — |
| Documentation et rapports | 4 ●●●●○ | Rapports SportSee et Puls-Events, README à jour | — |

## C. Soft skills

| Soft skill | Niveau proposé | Situation qui le montre |
|---|---|---|
| Esprit d'analyse et rigueur | 4 ●●●●○ | Instrument de mesure corrigé après relecture des verdicts, sans toucher au système (D8, D12) |
| Honnêteté sur les limites | 4 ●●●●○ | Critère fixé avant l'essai écarté et justifié publiquement (D16) ; limites de la démo assumées (D22) |
| Adaptabilité | 4 ●●●●○ | Hébergement devenu payant puis CPU bridé : deux pivots en une semaine (D20, D21) |
| Curiosité et apprentissage continu | 4 ●●●●○ | Du tabulaire classique aux LLM et au MLOps en un an |
| Communication et vulgarisation | 3 ●●●○○ | Soutenances, sections « pour les non-spécialistes » des README |
| Autonomie et gestion de projet | 3 ●●●○○ | Projet personnel mené seul de bout en bout ; mais temps non relevé |
| Travail en équipe | 4 ●●●●○ | 5 ans en marketing digital : projets de plusieurs mois avec des parties prenantes internes et externes (équipes produit, Ops, technique) ; alternance : brief construit avec les services métier pour répondre au mieux à leur besoin data |

## D. Langues

| Langue | Niveau |
|---|---|
| Français | langue maternelle |
| Anglais | C1 |

## E. Axes de progrès

| Axe | Pourquoi | Plan | Échéance |
|---|---|---|---|
| Cloud et big data (Spark) | Aucune pratique à ce jour ; compétence fréquente dans les offres de Data Scientist | Mini-projet PySpark sur Databricks Free Edition : tables Home Credit (jointures, agrégations), comparaison avec pandas ; la compétence entrera dans la grille avec sa preuve | après la mise en ligne du portfolio |
