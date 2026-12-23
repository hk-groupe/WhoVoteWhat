# 🗳️ Votons.app — Présidentielle 2027

Site d'information électorale : un quiz d'affinité pour découvrir quel candidat à l'élection présidentielle française de 2027 se rapproche le plus de vos idées — et bien plus.

> ℹ️ **Ce document explique, en toute transparence, comment le site fonctionne** : d'où viennent les données, comment les scores sont calculés, ce qui est automatisé, ce qui reste humain, et quelles sont nos limites. La documentation technique (installation, déploiement, stack) est dans [`README-dev.md`](./README-dev.md).

## ✨ Les fonctionnalités

### 🎯 Le quiz d'affinité
1. **100 questions** (10 thèmes × 10) sur les propositions des candidats ayant publié leur programme : économie, retraites, institutions, immigration, sécurité, écologie, éducation, Europe & politique internationale, numérique & IA, religion & laïcité.
2. **3 réponses possibles** : d'accord, mitigé, pas d'accord — le nombre de questions (10 à 100) est choisi librement.
3. **Résultat** : score de compatibilité pour chaque candidat + détail des accords/désaccords, avec la position exacte extraite du programme officiel.

### ✍️ Compose ton programme
Piochez parmi **les propositions extraites des programmes officiels 2027 représentés sur le site**, listées de manière anonyme et regroupées par thématique, pour composer votre propre programme — puis comparez-le à ceux des candidats : quelles propositions vous sont communes, lesquelles divergent, avec pour chacune le lien direct vers sa source dans le programme d'origine.

### 🗳️ Récap des votes
Voir clairement, **par groupe parlementaire, qui a voté quoi** à l'Assemblée nationale (17e législature) :
- **Les 20 derniers scrutins publics** et leur résultat officiel (adopté / rejeté), avec le détail pour / contre / abstention de chaque groupe.
- **Par thèmes** (budget & impôts, santé & fin de vie, enfance & protection) : la position cumulée de chaque groupe sur des scrutins de référence.
- **Recherche** d'un scrutin par mot-clé ou numéro.

### 👥 Les candidats
Uniquement les candidats ayant publié leur programme 2027, avec le résumé et les propositions issues de ce programme. Les candidats sans programme sont **supprimés des données**, et non simplement masqués par un filtre. En attendant la liste officielle du Conseil constitutionnel, les candidats déclarés avec un programme publié sont conservés ; leur statut officiel sera mis à jour après publication de cette liste.

### 📅 Le calendrier
Toutes les élections à venir, en France et en Europe.

## 📚 Sources — 100 % officielles

Les positions sont extraites des sites et programmes officiels des candidats :

| Candidat | Parti | Programme |
|---|---|---|
| Jean-Luc Mélenchon | La France Insoumise | [melenchon2027.fr — L'Avenir en commun](https://melenchon2027.fr/programme/decouvrir/) |
| Raphaël Glucksmann | Place publique | [place-publique.eu](https://www.place-publique.eu/) |
| Gabriel Attal | Renaissance | [attalpresident.fr](https://attalpresident.fr/) |
| Édouard Philippe | Horizons | [edouardphilippe.fr](https://www.edouardphilippe.fr/) |
| Marine Le Pen | Rassemblement National | [marinelepen.com — mesures, articles, tracts et lettres 2027](https://marinelepen.com/materiel-de-campagne) |

Les candidats sans programme 2027 publié ne sont pas intégrés au site. Aucun ancien programme ni prise de position publique ne sert de position de repli.

Références institutionnelles : [Conseil constitutionnel](https://www.conseil-constitutionnel.fr/) pour la future liste officielle des candidatures et [programme-candidats.interieur.gouv.fr](https://programme-candidats.interieur.gouv.fr/) pour les professions de foi publiées par le ministère de l'Intérieur.

Pour le récap des votes, la source unique et officielle est l'**open data de l'Assemblée nationale** — https://www.assemblee-nationale.fr/dyn/17/scrutins — avec un lien direct depuis chaque fiche pour vérifier et aller plus loin.

## 🧮 Méthode de scoring — comment le score est calculé

- Chaque candidat a une position par question : **pour (1)**, **nuancé (0)**, **contre (-1)**.
- Une réponse d'accord avec un candidat « pour » rapporte +1 ; un désaccord -1.
- Les positions « nuancées » et les réponses « je ne sais pas » sont neutralisées (exclues du dénominateur).
- Score final : `50 + (accords − désaccords) / questions comptées × 50`, normalisé sur 0–100 %.

**Code couleur des scores** : 0–25 % rouge · 25–50 % orange · 50–75 % bleu · 75–100 % vert.

## 🔍 Statuts et labels — que signifient-ils ?

| Label | Signification |
|---|---|
| ⚠️ **Candidat déclaré** (violet) | Candidature déclarée publiquement, en attendant sa validation par le Conseil constitutionnel ; ce statut n'exclut pas le candidat si son programme 2027 est publié |
| **Candidature officielle** | Candidature validée officiellement, à afficher après publication de la liste du Conseil constitutionnel |
| 📄 **Programme publié** | Le programme de campagne 2027 est publié : les propositions affichées sont directement issues du programme officiel |

## 🔄 Comment les données sont mises à jour

La fraîcheur des données repose sur un mélange **d'automatisation et de travail éditorial humain** — voici exactement qui fait quoi :

### Automatique (chaque jour)
- **Scrutins de l'Assemblée nationale** : chaque nuit, l'open data officielle est téléchargée et agrégée par groupe parlementaire — la section « Récap des votes » se met à jour toute seule.
- **Propositions des programmes** : les pages des programmes officiels publiés sont re-extraites chaque jour (intitulés exacts, liens directs).
- **Conseil constitutionnel** : les actualités et décisions officielles sont surveillées. Lorsqu'une liste 2027 est détectée, seuls les statuts des correspondances exactes passent à « officiel » ; sans liste, rien ne change.
- **Brouillons du quiz** : un moteur de similarité lexicale propose des positions à partir des textes officiels, avec citation, URL et indice de similarité. Ces brouillons ne sont jamais publics ni appliqués automatiquement. Pour Marine Le Pen, un extracteur dédié lit les articles, tracts et lettres de `marinelepen.com` ; ces extraits alimentent uniquement les brouillons à valider, pas le comparateur de programmes.
- **Surveillance des sources** : les URLs des programmes et sources de tous les candidats sont vérifiées (site inaccessible, page déplacée) — toute anomalie est signalée dans un rapport quotidien.

### Éditorial (par des humains)
- **Statuts des candidatures** : le statut « officiel » peut être mis à jour sur correspondance exacte avec la liste du Conseil ; les statuts déclaré, conditionnel et potentiel restent vérifiés et saisis via le back-office.
- **Ajout des candidats** : uniquement après publication de leur programme 2027, avec une URL de programme obligatoire. Un nom détecté sur la liste officielle n'est pas ajouté automatiquement sans dossier de programme.
- **Positions sur les questions du quiz** : un humain vérifie chaque brouillon dans le back-office, peut corriger le choix pour / nuancé / contre, puis le valide ou le rejette. La validation conserve l'auteur, la date, la citation et le lien de la source.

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
- **Aide à la détection des positions** : l'indice de similarité n'est pas un pourcentage de certitude. Les négations, chiffres et contextes peuvent tromper le moteur ; les sources de secours et les documents non extractibles sont signalés, et la validation humaine reste obligatoire.
- **Programmes incomplets** : « Compose ton programme » ne compare que les programmes publiés dont les propositions ont pu être extraites et vérifiées. Un candidat sans extraction vérifiée reste présenté sur sa fiche, mais n'apparaît pas dans ce comparatif.
- **Datation** : les positions sont datées (octobre 2026) et mises à jour au fil des publications officielles.

## 📌 Avertissement

**Votons.app est un projet indépendant de vulgarisation à but strictement informatif.** Les contenus proposés — quiz d'affinité, compose ton programme, récapitulatif des votes et positions des candidats — sont établis à partir de sources officielles, mais ne constituent **ni un conseil de vote**, ni une recommandation, ni un soutien à un candidat ou à une formation politique, et ne se substituent en aucun cas à la recherche et la lecture intégrale des programmes électoraux et des textes officiels.

L'application a pour seul objet de vous aider à **y voir plus clair** dans l'offre politique et à orienter votre propre réflexion. En utilisant ce site, vous reconnaissez que vos choix électoraux relèvent de votre seule et entière responsabilité.

---

🔧 Pour la documentation technique (installation, déploiement, choix de stack) : **[README-dev.md](./README-dev.md)**
