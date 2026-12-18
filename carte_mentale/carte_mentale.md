# Maxime Barbier — Data Scientist Machine Learning

## Ma représentation du métier

### Au début de la formation (janvier 2026, P1)
- Reconversion : communication et marketing, puis data analysis
- Le Data Scientist = modèles prédictifs, ML, mise en production
- Projets les plus motivants : ML, MLOps, LLM, cadrage IA (P11)
- Projets les plus redoutés : RAG (P9), images semi-supervisées (P7)

### Aujourd'hui (décembre 2026) [à valider]
- Le modèle n'est qu'une partie : besoin métier, données, mesure et déploiement pèsent autant
- Mesurer avant d'améliorer : baseline, jeu de test figé, critères fixés avant l'essai
- Un instrument de mesure se vérifie aussi (relecture des verdicts du juge LLM)
- Le métier inclut le coût et le pilotage : budget d'API, délais, arbitrages documentés
- Le RAG (P9), projet que je redoutais le plus en janvier, est devenu mon projet personnel

## Projets de formation

### P1 · Démarrez votre formation
- Livrable : fiche de début de formation (PDF)
- Compétence : définir le cadre de sa formation
- Ce que j'en retiens : objectif professionnel posé dès le départ (DS ML à dimension métier)

### P2 · Analysez les données de systèmes éducatifs
- Livrable : notebook EdStats + présentation « Pays à fort potentiel pour Academy » (PDF)
- Compétences : statistiques descriptives, nettoyage, environnement de travail
- Outils : pandas, matplotlib, seaborn
- Soft skill : synthétiser pour un décideur

### P3 · Anticipez les besoins en consommation de bâtiments
- Livrable : github.com/maximebarbier01/building-energy-Seattle
- Compétences : régression, nettoyage automatisé, choix d'algorithme, mise à l'échelle
- Outils : scikit-learn, XGBoost, LightGBM, CatBoost, Optuna, Plotly, Keras
- Soft skill : rigueur (prévention des fuites de données)

### P4 · Classifiez automatiquement des informations
- Livrable : github.com/maximebarbier01/technova-attrition
- Compétences : classification supervisée, déséquilibre de classes, évaluation
- Outils : scikit-learn, CatBoost, XGBoost, SHAP, imbalanced-learn
- Soft skill : expliquer les facteurs de départ à une équipe RH

### P5 · Déployez un modèle de Machine Learning
- Livrable : github.com/maximebarbier01/futurisys-ml-api
- Compétences : API, base de données, authentification, tests
- Outils : FastAPI, Pydantic, PostgreSQL, SQLAlchemy, Docker, GitHub Actions, Hugging Face Spaces
- Soft skill : autonomie sur une stack nouvelle

### P6 · Initiez-vous au MLOps (1/2)
- Livrable : github.com/maximebarbier01/home-credit-mlops
- Compétences : hyperparamètres, sur/sous-apprentissage, seuil de décision au coût métier
- Outils : MLflow (suivi, registre), LightGBM, XGBoost, validation croisée stratifiée
- Soft skill : traduire une erreur de modèle en coût pour la banque

### P7 · Approches semi-supervisées en traitement d'images
- Livrable : github.com/maximebarbier01/brainscan-semisupervised
- Compétences : embeddings visuels pré-entraînés, clustering, labels faibles
- Outils : PyTorch, torchvision, UMAP, scikit-learn
- Ce que j'en retiens : projet redouté au départ, mené à terme

### P8 · Confirmez vos compétences en MLOps (2/2)
- Livrable : github.com/maximebarbier01/home-credit-mlops
- Compétences : cycle de vie du modèle, API, dashboard, dérive des données
- Outils : FastAPI, Docker, ONNX, CI/CD, tableau de bord de monitoring
- Soft skill : rendre une décision de crédit explicable

### P9 · Concevez et déployez un système RAG
- Livrable : github.com/maximebarbier01/puls-events-rag (v1.0.0)
- Compétences : RAG, recherche vectorielle, prompting, API
- Outils : LangChain, FAISS, sentence-transformers, Mistral, FastAPI, Docker
- Ce que j'en retiens : le projet le plus redouté est devenu le socle du projet personnel

### P10 · Évaluez les performances d'un LLM
- Livrable : github.com/maximebarbier01/sportsee-llm-eval
- Compétences : évaluation de LLM, sortie structurée, outil SQL
- Outils : Ragas, Pydantic AI, Logfire, SQLite
- Soft skill : esprit critique sur les métriques (un juge LLM peut se tromper)

### P11 · Réalisez le cadrage d'un projet IA
- Livrable : cadrage du POC Fashion-Insta (présentation COMEX, fiche de soutenance, rapport financier)
- Compétences : besoin métier → problème de data science, valeur attendue, budget, planning, profils data
- Soft skill : convaincre un comité de direction

### P12 · Recommandation avec données multi-sources (Agritech Answers)
- Livrable : github.com/maximebarbier01/agritech-crop-reco
- Réalisation : recommandation de cultures + projection du rendement ou du chiffre d'affaires (prix producteurs)
- Outils : XGBoost, CatBoost, Optuna, MLflow, FastAPI, Streamlit, Docker, CI/CD
- Soft skill : rendre le modèle utilisable par un agriculteur

### P13 · Réalisez votre portfolio
- Livrables : projet personnel, rapport de conduite de projet, carte mentale, portfolio

## Projet personnel technique : Puls-Events RAG v2
- Démo : puls-events.streamlit.app
- Contribution : audit de la v1, jeu de test figé, 3 phases d'amélioration mesurées, démo publique, release 2.0.1
- Résultats : questions datées traitées, refus nets, 0 € d'hébergement, 7,27 € d'API
- Ce que j'en retiens : mesurer avant d'améliorer, documenter chaque décision (D1–D22)
- Axes de progrès : relever le temps passé à chaque séance, estimer les fins de phase
- Challenges : hébergement devenu payant, corpus multiplié par 5,5 → index préconstruit

## Expériences professionnelles
- 5 ans en marketing digital : projets de plusieurs mois, parties prenantes internes et externes (produit, Ops, technique)
- Alternance Data Scientist (jusqu'en février 2027) : briefs co-construits avec les services métier, SQL/SAS au quotidien (analyses de campagnes et de produits, jeux d'entraînement, ciblage client)

## Compétences clés (détail : grille d'auto-évaluation)
- ●●●●● Analyse exploratoire et statistiques
- ●●●●● SQL et SAS
- ●●●●○ ML supervisé, optimisation, NLP/LLM/RAG, évaluation de LLM, API et déploiement, Python, visualisation (Plotly)
- ●●●○○ MLOps (dont observabilité), semi-supervisé, interprétabilité, agents, démos
- ●●○○○ Deep learning et vision
- Langues : français (natif), anglais (C1)

## Soft skills
- Esprit d'analyse et rigueur
- Honnêteté sur les limites
- Adaptabilité
- Curiosité et apprentissage continu
- Travail en équipe
- Communication et vulgarisation
- Autonomie et gestion de projet

## Axes de progrès
- Cloud et big data : mini-projet PySpark sur Databricks
- Deep learning : entraîner et fine-tuner un réseau
- Pilotage : relever le temps passé en continu
