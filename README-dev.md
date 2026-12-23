# 🔧 Votons.app — Documentation technique

Documentation à destination des développeurs : stack, choix techniques, installation locale et mise en production. Pour la présentation du site et sa transparence : **[README.md](./README.md)**.

## 🛠️ Stack et pourquoi ces choix

| Technologie | Rôle | Pourquoi ce choix |
|---|---|---|
| **React 19** | Front (UI) | Écosystème mature, composants réutilisables (badges, légendes partagés entre écrans), hooks pour un état local simple. Aucune dépendance UI externe : tout le style est fait main dans `index.css`. |
| **Vite 8** | Build / dev server | Démarrage instantané, HMR rapide, build statique optimisé (`dist/`) déployable partout. Le proxy intégré (`/api` → port 4000) évite tout CORS en local. |
| **Node sans framework** (`node:http`) | Backend | Le serveur (`server/index.mjs`) n'a **aucune dépendance npm** : modules natifs uniquement. Résultat : `npm ci` n'installe rien côté serveur, déploiement FTP possible sans build serveur, surface d'attaque minimale. |
| **ESM partout** (`.mjs`, `.jsx`) | Modules | Import/export natifs, un seul système de modules entre front et back, pas de transpilation serveur. |
| **oxlint** | Lint | Linter Rust très rapide (~60 ms), zéro config, 0 erreur tolérée. |
| **PM2** | Process manager | Redémarrage automatique, logs, démarrage au boot (`pm2 startup`). |
| **Caddy** *(ou Nginx + Certbot)* | Reverse proxy | Caddy gère le HTTPS automatiquement (obtention + renouvellement Let's Encrypt sans intervention). |

**Architecture en bref** :

```
Navigateur ── dist/ (statique) ──┐
                               ├── Caddy/Nginx (HTTPS, /api → proxy)
Navigateur ── /api/* ───────────┘         │
                                          ▼
                              API Node (port 4000)
                              ├─ contenu partagé (back-office)
                              ├─ scrutins consolidés (open data AN)
                              └─ fusion auto code ↔ contenu.json
```

- **Repli gracieux** : si l'API est injoignable, le front retombe sur les données du code source (`src/data/programmes.mjs`) — le site reste consultable.
- **Fusion et migration unique** : au démarrage, l'API fusionne les candidats/positions du code source dans `server/data/contenu.json`. Une migration versionnée supprime une seule fois les anciens dossiers sans programme et leurs données associées, sans filtrer les ajouts ultérieurs ; les éditions et candidats personnalisés avec programme sont préservés.

## 📁 Structure du projet

```
├── index.html                  # point d'entrée (titre, favicon)
├── src/
│   ├── App.jsx                 # écrans : accueil, quiz, résultats, transparence
│   ├── ComposeProgramme.jsx    # « Compose ton programme » (sélection + comparatif)
│   ├── Candidats.jsx           # fiches candidats
│   ├── RecapVotes.jsx          # scrutins de l'Assemblée
│   ├── Calendrier.jsx          # élections à venir
│   ├── Badges.jsx              # badges statut / programme (info-bulles)
│   ├── LegendeLabels.jsx       # légende des labels (partagée)
│   ├── NomInformel.jsx         # affichage « Parti · Nom »
│   ├── couleurScore.mjs        # code couleur des scores (0-25 rouge … 75-100 vert)
│   ├── backoffice/             # back-office (édition contenu) + store
│   ├── api/client.mjs          # client API du front
│   └── data/
│       ├── programmes.mjs      # ⭐ candidats avec programme, statuts, questions, positions, thèmes
│       └── propositions-programmes.mjs # propositions extraites des programmes officiels
├── server/
│   ├── index.mjs               # API (contenu partagé, comptes, sessions, validation des brouillons)
│   ├── scrutins.mjs            # consolidation open data Assemblée nationale
│   ├── brouillons-positions.mjs # stockage et application des décisions humaines
│   └── data/                   # contenu.json, brouillons, scrutins consolidés, rapports (⚠️ ne pas écraser en déploiement)
├── scripts/
│   ├── maj-quotidienne.mjs     # mise à jour quotidienne complète (cron)
│   ├── maj-scrutins.mjs        # scrutins seuls
│   ├── maj-candidatures.mjs    # veille du Conseil constitutionnel
│   ├── generer-positions-quiz.mjs # brouillons de positions à valider
│   ├── extraire-propositions.mjs # extraction des programmes officiels
│   └── lib/                    # analyse des sources et moteur de similarité
└── public/
    └── favicon.svg             # urne de vote aux couleurs de la marque
```

### Où modifier quoi

| Je veux changer… | Fichier |
|---|---|
| Un candidat avec programme publié (nom, parti, couleur, statut, URL programme, libellé facultatif) | `src/data/programmes.mjs` → `CANDIDATS` ou back-office |
| Une question du quiz ou une position sourcée | `src/data/programmes.mjs` → `QUESTIONS` |
| Le moteur qui devine les positions à vérifier | `scripts/lib/moteur-positions-quiz.mjs` |
| La détection de la liste officielle 2027 | `scripts/lib/conseil-constitutionnel.mjs` |
| L’extracteur des articles et documents Le Pen | `scripts/lib/lepen.mjs` |
| Les thèmes (labels, emojis) | `src/data/programmes.mjs` → `THEMES` |
| Les libellés des badges de statut | `src/data/programmes.mjs` → `STATUTS` |
| Le code couleur des scores | `src/couleurScore.mjs` |
| Les couleurs de la marque | `src/index.css` → `:root` (`--violet`, `--rose`…) |

## 💻 Installation locale

Prérequis : **Node.js 18+** et npm.

```bash
git clone git@github.com:hk-groupe/WhoVoteWhat.git
cd WhoVoteWhat
npm install
```

### Lancer le site (2 terminaux)

```bash
# Terminal 1 — front (http://localhost:5173)
npm run dev

# Terminal 2 — API (http://localhost:4000)
npm run api
```

Vite proxifie `/api` vers le port 4000 : le front et le back-office fonctionnent ensemble. **Sans le terminal 2**, vous verrez des erreurs proxy (`ECONNREFUSED`) et le site utilisera les données de repli du code source.

### Vérifier l'installation

```bash
npm test       # données, automatisation et validation des brouillons
npm run lint   # 0 erreur attendu
npm run build  # génère dist/
```

### ⚠️ Données locales persistées

Le back-office sauvegarde dans `server/data/contenu.json` et `server/data/positions-quiz-a-verifier.json`. L'API recharge le contenu persisté lors de sa lecture pour prendre en compte les mises à jour de la commande. **Ne supprimez pas `contenu.json`** : il contient aussi les comptes. Utilisez la réinitialisation du back-office si nécessaire. Les brouillons peuvent être régénérés avec `npm run maj-positions-quiz`.

Les scrutins consolidés (`server/data/scrutins-*.json`, cache) se régénèrent automatiquement.

## 🚀 Mise en production

Le site a deux composants à déployer :

- **Front** : site statique généré dans `dist/` — servi par Caddy/Nginx.
- **API Node** (`server/index.mjs`) : contenu partagé (back-office) + consolidation quotidienne des scrutins. Doit tourner en process persistant (PM2).

> 💡 **Contenu persisté** : si un `server/data/contenu.json` existe déjà, l'API **fusionne automatiquement** au démarrage les candidats et positions manquants du code source. Vos éditions du back-office restent intactes.

### Méthode A — Déploiement via Git avec clé SSH (recommandée)

#### 1. Préparer le serveur

- **Node.js 18+** et npm installés.
- Le domaine pointe (A/AAAA) vers l'IP du serveur.
- Accès SSH au serveur.

#### 2. Créer la clé de déploiement SSH

```bash
ssh-keygen -t ed25519 -C "deploy-votons" -f ~/.ssh/id_ed25519_deploy -N ""
cat ~/.ssh/id_ed25519_deploy.pub
```

Déclarer la clé sur GitHub : repo `hk-groupe/WhoVoteWhat` → **Settings → Deploy keys → Add deploy key** (Read only suffit).

```bash
mkdir -p ~/.ssh && chmod 700 ~/.ssh
cat >> ~/.ssh/config <<'EOF'
Host github.com
  User git
  IdentityFile ~/.ssh/id_ed25519_deploy
  IdentitiesOnly yes
EOF
chmod 600 ~/.ssh/config
ssh -T git@github.com   # attendu : "Hi hk-groupe/WhoVoteWhat!"
```

#### 3. Récupérer le code et installer

```bash
sudo mkdir -p /srv && sudo chown $USER /srv
git clone git@github.com:hk-groupe/WhoVoteWhat.git /srv/WhoVoteWhat
cd /srv/WhoVoteWhat
npm ci
```

#### 4. Configurer les variables d'environnement

| Variable | Rôle | Valeur recommandée en production |
|---|---|---|
| `PORT` | Port d'écoute de l'API | `4000` |
| `CLE_SECRETE` | Clé de session du back-office | chaîne aléatoire longue (**obligatoire**, sinon les sessions ne survivent pas à un redémarrage) |
| `ORIGINE_AUTORISEE` | Origine CORS autorisée | votre domaine (ne pas laisser `*` en production) |
| `HEURE_MAJ_SCRUTINS` | Heure de la consolidation quotidienne | `03:30` par défaut |
| `VITE_API_URL` | URL de l'API intégrée au build | laisser vide — l'API est proxifiée sur `/api` du même domaine |

```bash
cat > ecosystem.config.cjs <<'EOF'
module.exports = {
  apps: [{
    name: 'votons-api',
    script: 'server/index.mjs',
    env: {
      PORT: 4000,
      CLE_SECRETE: '<coller ici le résultat de openssl rand -hex 32>',
      ORIGINE_AUTORISEE: 'https://votons.app'
    }
  }]
}
EOF
chmod 600 ecosystem.config.cjs
```

#### 5. Construire et démarrer

```bash
npm run build
sudo npm install -g pm2
pm2 start ecosystem.config.cjs
pm2 save
sudo env PATH=$PATH:/usr/bin pm2 startup systemd -u $USER --hp $HOME
```

> ⚠️ `pm2 startup` affiche la commande exacte à exécuter : la copier telle quelle. Après `pm2 save`, l'API redémarre au reboot du serveur.

#### 6. Exposer le site (reverse proxy + HTTPS)

**Variante Caddy (recommandée — HTTPS automatique)** :

```bash
sudo tee /etc/caddy/Caddyfile >/dev/null <<'EOF'
votons.app {
    root * /srv/WhoVoteWhat/dist
    encode gzip
    handle /api/* {
        reverse_proxy 127.0.0.1:4000
    }
    handle {
        try_files {path} /index.html
        file_server
    }
}
EOF
sudo systemctl reload caddy
```

**Variante Nginx + Certbot** :

```bash
sudo apt install nginx certbot python3-certbot-nginx
sudo tee /etc/nginx/sites-available/votons.app >/dev/null <<'EOF'
server {
  listen 80;
  server_name votons.app;
  root /srv/WhoVoteWhat/dist;
  index index.html;
  location / { try_files $uri $uri/ /index.html; }
  location /api {
    proxy_pass http://127.0.0.1:4000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
EOF
sudo ln -sf /etc/nginx/sites-available/votons.app /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d votons.app
```

#### 7. Mettre à jour (routine)

```bash
cd /srv/WhoVoteWhat
git pull
npm ci
npm run build
pm2 restart votons-api
```

### Méthode B — Déploiement via FTP / SFTP

Le backend n'ayant **aucune dépendance externe**, rien n'est à installer sur le serveur.

1. En local : `git pull && npm ci && npm run build`
2. Transférer **uniquement** : `dist/`, `server/` (⚠️ ne pas écraser `server/data/`), `public/`, `package.json`, `package-lock.json`
3. Sur le serveur : configurer les variables (méthode A, étape 4) puis :
   ```bash
   sudo npm install -g pm2
   pm2 start server/index.mjs --name votons-api
   pm2 save && pm2 startup
   ```
4. Mise à jour : re-transférer `dist/` et `server/` puis `pm2 restart votons-api`.

### Variante « front seul » (hébergement 100 % statique)

Sans Node, déployez uniquement `dist/` : le site reste **totalement fonctionnel en lecture** grâce au repli sur les données du code source. Limites : pas de back-office en ligne, pas de mise à jour quotidienne des scrutins.

## 🔄 Mise à jour quotidienne des données (cron)

`npm run maj-quotidienne` orchestre :

1. **Scrutins** — open data de l'Assemblée nationale → `server/data/`.
2. **Propositions des programmes officiels** — extraction → `src/data/propositions-programmes.mjs`.
3. **Conseil constitutionnel** — surveillance des actualités et décisions PDR. Une liste 2027 détectée met à jour uniquement les statuts des correspondances exactes ; aucun candidat n'est ajouté ou rétrogradé automatiquement. Sans liste, le statut est `en_attente` et les données ne changent pas.
4. **Positions du quiz** — génération de brouillons par similarité lexicale, avec citation, URL, mots communs et indice de similarité. Les positions validées ne sont jamais écrasées.
5. **Vérification des URLs** des programmes (404, redirections inter-domaines).
6. **Cohérence** candidats du code vs contenu persisté.

### Commandes séparées

```bash
npm run maj-scrutins
npm run maj-candidatures
npm run maj-positions-quiz
```

Pour limiter la génération à certains candidats :

```bash
CANDIDATS_POSITIONS=lepen,glucksmann npm run maj-positions-quiz
```

Si la découverte automatique ne trouve pas une page précise, une URL directe peut être configurée, uniquement sur le domaine officiel du Conseil :

```bash
URL_LISTE_CANDIDATS_2027=https://www.conseil-constitutionnel.fr/... npm run maj-candidatures
```

### Validation humaine des positions

- Les brouillons sont écrits dans `server/data/positions-quiz-a-verifier.json` et lus directement par l'API, sans redémarrage.
- Dans le back-office administrateur, l'onglet **🧪 Positions** permet de filtrer par candidat, similarité et changement proposé.
- Le validateur vérifie l'extrait et le lien officiel, choisit **pour / nuancé / contre**, puis valide ou rejette. Une acceptation enregistre la position, l'auteur, la date, le moteur et la source ; un rejet ne change aucune donnée du quiz.
- Les liens directs des positions validées sont utilisés dans les fiches et les résultats.

### Source dédiée Le Pen

- `scripts/lib/lepen.mjs` lit les métadonnées des tracts et lettres de `marinelepen.com/materiel-de-campagne`, puis deux pages d’actualités et huit articles éditoriaux maximum.
- L’URL publique du candidat pointe vers cette page de mesures et documents, qui répond en HTML lisible. Son libellé personnalisé est modifiable via `programmeLabel` dans le back-office.
- La migration de contenu **v3** met à jour uniquement `programme`, `sourceLabel` et `programmeLabel` de Le Pen dans un `contenu.json` existant. Elle ne relance pas le nettoyage des candidats et préserve les autres éditions, positions et comptes.
- Les articles peuvent contenir du contexte ou des chiffres plutôt que des mesures : leurs extraits alimentent **uniquement les brouillons du quiz**, pas `PROPOSITIONS_PROGRAMMES` ni « Compose ton programme ».
- Les PDF sont liés comme sources à vérifier, mais leur texte binaire n’est pas extrait. Les discours, nominations et liens externes sont exclus.

### Rapports et limites

- Rapport global : `server/data/rapport-maj.json`.
- Veille du Conseil : `server/data/rapport-candidatures.json`.
- Génération des positions : `server/data/rapport-positions-quiz.json`.
- L'indice de similarité n'est pas une probabilité de justesse. Négations, nombres et contexte peuvent produire des erreurs : la validation humaine est obligatoire.
- Si le programme principal est inaccessible, le site officiel de campagne peut servir de source de secours. Les brouillons sont alors marqués `sourceSecours`, le rapport est `partiel` et la commande globale signale une erreur.
- Les protections anti-robot ne sont pas contournées. Les PDF sans extracteur configuré ne sont pas lus ; il faut alors compléter l'URL ou ajouter un extracteur officiel dédié.

Rapport global : exit code 1 si une étape échoue ou si une source est seulement partiellement exploitable. L'option `--commit` ne commite **uniquement** `src/data/propositions-programmes.mjs`, et seulement si la commande est sans erreur ; elle n'embarque jamais `server/data/` (comptes, contenu édité et brouillons).

```cron
0 4 * * * cd /srv/WhoVoteWhat && /usr/bin/node scripts/maj-quotidienne.mjs --commit >> /var/log/votons-maj.log 2>&1
```

## ✅ Vérifier la mise en production

- Le site se charge : page « 👥 Les candidats » affiche les **5 candidats avec programme publié** et aucun dossier sans programme.
- Les fiches et le quiz utilisent uniquement les positions issues des programmes 2027, sans bandeau de repli.
- Le quiz fonctionne et classe les candidats présents dans les données nettoyées.
- « 🗳️ Récap des votes » affiche les scrutins (données consolidées depuis l'API).
- Le back-office est accessible depuis le menu (connexion requise, `CLE_SECRETE` configurée).
- L'onglet administrateur « 🧪 Positions » affiche les brouillons et permet de les valider ou les rejeter sans modifier les positions avant validation.
- `https://votons.app/api/contenu` répond en JSON.
- En cas d'API injoignable, le site reste consultable (repli embarqué).
