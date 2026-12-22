# 🗳️ Votons.app — Présidentielle 2027

Site d'information électorale : un quiz d'affinité pour découvrir quel candidat à l'élection présidentielle française de 2027 se rapproche le plus de vos idées — et bien plus.

> ℹ️ **Ce document explique, en toute transparence, comment le site fonctionne** : d'où viennent les données, comment les scores sont calculés, ce qui est automatisé, ce qui reste humain, et quelles sont nos limites. La documentation technique (installation, déploiement, stack) est dans [`README-dev.md`](./README-dev.md).

## ✨ Les fonctionnalités

### 🎯 Le quiz d'affinité
1. **Des questions sourcées** sur les propositions des candidatures éligibles : économie, retraites, institutions, immigration, sécurité, écologie, éducation, Europe & politique internationale, numérique & IA, religion & laïcité.
2. **3 réponses possibles** : d'accord, mitigé, pas d'accord — le nombre de questions est choisi librement dans la limite des positions disponibles.
3. **Résultat** : score de compatibilité pour chaque candidat affiché + détail des accords/désaccords, avec la position exacte extraite de son programme 2027.

### ✍️ Compose ton programme
Piochez parmi **les propositions extraites des programmes officiels 2027 des candidatures éligibles**, listées de manière anonyme et regroupées par thématique, pour composer votre propre programme — puis comparez-le à ceux des candidats affichés : quelles propositions vous sont communes, lesquelles divergent, avec pour chacune le lien direct vers sa source dans le programme d'origine.

### 🗳️ Récap des votes
Voir clairement, **par groupe parlementaire, qui a voté quoi** à l'Assemblée nationale (17e législature) :
- **Les 20 derniers scrutins publics** et leur résultat officiel (adopté / rejeté), avec le détail pour / contre / abstention de chaque groupe.
- **Par thèmes** (budget & impôts, santé & fin de vie, enfance & protection) : la position cumulée de chaque groupe sur des scrutins de référence.
- **Recherche** d'un scrutin par mot-clé ou numéro.

### 👥 Les candidats
Uniquement les **candidatures officielles validées par le Conseil constitutionnel** dont le **programme 2027 est déjà disponible**, avec le résumé et les propositions issues de ce programme. Les autres dossiers restent gérables dans le back-office mais sont exclus de toutes les parties publiques : fiches, quiz, résultats, transparence et comparateur.

### 📅 Le calendrier
Toutes les élections à venir, en France et en Europe.

## 📚 Sources — 100 % officielles

Les positions affichées sont extraites exclusivement des programmes 2027 disponibles sur les sites officiels des candidats éligibles. Les anciens programmes et les prises de position publiques ne sont jamais utilisés dans les contenus publics.

Références institutionnelles :
- [Conseil constitutionnel](https://www.conseil-constitutionnel.fr/) pour la validation officielle des candidatures ;
- [programme-candidats.interieur.gouv.fr](https://programme-candidats.interieur.gouv.fr/) pour les professions de foi publiées par le ministère de l'Intérieur.

Pour le récap des votes, la source unique et officielle est l'**open data de l'Assemblée nationale** — https://www.assemblee-nationale.fr/dyn/17/scrutins — avec un lien direct depuis chaque fiche pour vérifier et aller plus loin.

## 🧮 Méthode de scoring — comment le score est calculé

- Chaque position publiée vaut **pour (1)**, **nuancé (0)** ou **contre (-1)** ; une question sans position vérifiée pour un candidat est ignorée pour son score.
- Une réponse d'accord avec un candidat « pour » rapporte +1 ; un désaccord -1.
- Les positions « nuancées », les positions absentes et les réponses « je ne sais pas » sont neutralisées (exclues du dénominateur).
- Score final : `50 + (accords − désaccords) / questions comptées × 50`, normalisé sur 0–100 %.

**Code couleur des scores** : 0–25 % rouge · 25–50 % orange · 50–75 % bleu · 75–100 % vert.

## 🔍 Statuts et labels — que signifient-ils ?

| Label | Signification |
|---|---|
| 🏛️ **Candidature officielle** | Candidature validée par le Conseil constitutionnel |
| 📄 **Programme publié** | Le programme 2027 est disponible et les propositions affichées en sont directement issues |

Les statuts « déclaré », « conditionnel » et « potentiel » restent disponibles dans le back-office pour suivre les dossiers, mais ils ne donnent lieu à aucune publication tant que les deux conditions ci-dessus ne sont pas réunies.

## 🔄 Comment les données sont mises à jour

La fraîcheur des données repose sur un mélange **d'automatisation et de travail éditorial humain** — voici exactement qui fait quoi :

### Automatique (chaque jour)
- **Scrutins de l'Assemblée nationale** : chaque nuit, l'open data officielle est téléchargée et agrégée par groupe parlementaire — la section « Récap des votes » se met à jour toute seule.
- **Propositions des programmes** : les pages des programmes officiels sont re-extraites chaque jour (intitulés exacts, liens directs), puis seules celles des candidatures éligibles alimentent le site public.
- **Surveillance des sources** : les URLs des programmes et sources sont vérifiées (site inaccessible, page déplacée) — toute anomalie est signalée dans un rapport quotidien.

### Éditorial (par des humains)
- **Statuts des candidatures** (déclaré / officiel / conditionnel) : ils sont vérifiés sur les sources institutionnelles et saisis via le back-office.
- **Disponibilité du programme** : un indicateur dédié du back-office doit être activé, avec l'URL du programme, pour rendre un candidat officiel visible.
- **Positions sur les questions du quiz** : chaque position publique est relue, sourcée et datée par rapport au texte du programme 2027. Les positions de repli sont exclues automatiquement.

Un rapport de mise à jour est généré quotidiennement (`server/data/rapport-maj.json`) ; les anomalies détectées (ex. programme déplacé) sont vérifiées avant correction.

## 🔒 Vie privée — ce que nous collectons (rien)

**Aucune donnée personnelle n'est collectée.** :

- Le quiz tourne **entièrement dans votre navigateur** — vos réponses ne quittent jamais votre appareil.
- Aucun compte utilisateur, aucun cookie publicitaire, aucun traceur.
- Le backend ne sert que du contenu (programmes, scrutins) — il ne reçoit ni ne stocke vos réponses.
- Aucune donnée de navigation n'est exploitée à des fins commerciales.

## ⚖️ Limites assumées

- **Fenêtre glissante des scrutins** : le site affiche les 20 derniers scrutins et des votes de référence par thème (fenêtre de douze mois), pas l'intégralité de la législature. Les « non-votants » (présidents de séance, absents) ne sont pas comptés dans les jauges.
- **Simplification assumée** : les scores et synthèses résultent d'un traitement simplifié d'informations publiques — ils ne reflètent pas l'exhaustivité ni la complexité des programmes.
- **Programmes incomplets** : « Compose ton programme » ne compare que les candidatures éligibles dont les propositions sont extractibles et vérifiées. Si aucune candidature ne remplit les conditions, les fonctionnalités concernées affichent un message d'attente plutôt qu'un classement incomplet.
- **Datation** : les positions sont datées (octobre 2026) et mises à jour au fil des publications officielles.

## 📌 Avertissement

**Votons.app est un projet indépendant de vulgarisation à but strictement informatif.** Les contenus proposés — quiz d'affinité, compose ton programme, récapitulatif des votes et positions des candidats — sont établis à partir de sources officielles, mais ne constituent **ni un conseil de vote**, ni une recommandation, ni un soutien à un candidat ou à une formation politique, et ne se substituent en aucun cas à la recherche et la lecture intégrale des programmes électoraux et des textes officiels.

L'application a pour seul objet de vous aider à **y voir plus clair** dans l'offre politique et à orienter votre propre réflexion. En utilisant ce site, vous reconnaissez que vos choix électoraux relèvent de votre seule et entière responsabilité.

---

🔧 Pour la documentation technique (installation, déploiement, choix de stack) : **[README-dev.md](./README-dev.md)**
