// statut : 'declare' = candidat déclaré, 'conditionnelle' = candidature conditionnelle
// (liste au 12 octobre 2026, source : electionpresidentielle2027.com/candidats-presidentielle-2027/)
export const STATUTS = {
  declare: {
    label: 'Candidat déclaré',
    emoji: '⚠️',
    couleur: '#8700f7',
    aide: "Candidature déclarée publiquement, mais pas encore officielle : les parrainages n'ont pas été validés par le Conseil constitutionnel.",
  },
  conditionnelle: {
    label: 'Candidature conditionnelle',
    emoji: '❓',
    couleur: '#ffb703',
    aide: "Candidature déclarée publiquement, mais pas encore officielle : les parrainages n'ont pas été validés par le Conseil constitutionnel.",
  },
  officiel: {
    label: 'Candidature officielle',
    emoji: '🏛️',
    couleur: '#2a9d3a',
    aide: 'Candidature officielle : parrainages validés par le Conseil constitutionnel.',
  },
  potentiel: {
    label: 'Candidat potentiel',
    emoji: '🔎',
    couleur: '#6c757d',
    aide: "Candidat potentiel : pas de candidature déclarée, mais présence remarquée lors des dernières élections. Aucun programme de campagne n'est publié à ce jour.",
  },
}

export const CANDIDATS = [
  {
    id: 'melenchon',
    nom: 'Jean-Luc Mélenchon',
    parti: 'La France Insoumise',
    couleur: '#e63946',
    site: 'https://melenchon2027.fr/',
    programme: 'https://melenchon2027.fr/programme/decouvrir/',
    sourceLabel: 'L\'Avenir en commun (melenchon2027.fr)',
    statut: 'declare',
  },
  {
    id: 'glucksmann',
    nom: 'Raphaël Glucksmann',
    parti: 'Place publique',
    couleur: '#ff6b35',
    site: 'https://glucks2027.fr/',
    programme: 'https://www.wikiglucksmann.fr/programme.html',
    sourceLabel: 'Programme Place publique (place-publique.eu)',
    statut: 'declare',
  },
  {
    id: 'attal',
    nom: 'Gabriel Attal',
    parti: 'Renaissance',
    couleur: '#f77f00',
    site: 'https://attalpresident.fr/',
    programme: 'https://attalpresident.fr/',
    sourceLabel: 'attalpresident.fr',
    statut: 'declare',
  },
  {
    id: 'philippe',
    nom: 'Édouard Philippe',
    parti: 'Horizons',
    couleur: '#00b4d8',
    site: 'https://www.edouardphilippe.fr/',
    programme: 'https://www.edouardphilippe.fr/',
    sourceLabel: 'edouardphilippe.fr',
    statut: 'declare',
  },
  {
    id: 'lepen',
    nom: 'Marine Le Pen',
    parti: 'Rassemblement National',
    couleur: '#5e60ce',
    site: 'https://marinelepen.com/',
    programme: 'https://marinelepen.com/materiel-de-campagne',
    programmeLabel: '📄 Mesures et documents officiels 2027 ↗',
    sourceLabel: 'marinelepen.com — articles, tracts et lettres de campagne 2027',
    statut: 'declare',
  },
]

export const THEMES = {
  economie: { label: 'Économie & travail', emoji: '💰' },
  retraites: { label: 'Retraites', emoji: '👴' },
  institutions: { label: 'Institutions', emoji: '🏛️' },
  immigration: { label: 'Immigration', emoji: '🛂' },
  securite: { label: 'Sécurité & justice', emoji: '⚖️' },
  ecologie: { label: 'Écologie & énergie', emoji: '🌱' },
  education: { label: 'Éducation', emoji: '🎓' },
  europe: { label: 'Europe & politique internationale', emoji: '🇪🇺' },
  numerique: { label: 'Numérique & IA', emoji: '💻' },
  religion: { label: 'Religion & laïcité', emoji: '🕊️' },
}

// Liens "En savoir plus" : fiches officielles (vie-publique.fr, service-public.gouv.fr, info.gouv.fr) et ressources complémentaires
export const INFOS = {
  smic: [{ titre: 'Le SMIC, salaire minimum de croissance (travail-emploi.gouv.fr)', url: 'https://travail-emploi.gouv.fr/le-smic-salaire-minimum-de-croissance' }],
  travail35h: [{ titre: 'La durée légale du travail et les 35 heures (code.travail.gouv.fr)', url: 'https://code.travail.gouv.fr/fiche-ministere-travail/la-duree-legale-du-travail' }],
  impotsRevenu: [{ titre: "Impôt sur le revenu : calcul et paiement (service-public.gouv.fr)", url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/N219' }],
  dettePublique: [{ titre: "Les différences entre le déficit budgétaire et la dette de l'État (vie-publique.fr)", url: 'https://www.vie-publique.fr/fiches/21878-les-differences-entre-le-deficit-budgetaire-et-la-dette-de-letat' }],
  retraite2023: [{ titre: 'La loi réforme des retraites de 2023 (vie-publique.fr)', url: 'https://www.vie-publique.fr/loi/287916-loi-reforme-des-retraites-2023-plfss-rectificatif' }],
  asile: [{ titre: "Demande d'asile en France (service-public.gouv.fr)", url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2232' }],
  eloignement: [{ titre: "Éloignement d'un étranger : expulsion, OQTF... (service-public.gouv.fr)", url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/N109' }],
  peinesPlanchers: [{ titre: 'La loi du 10 août 2007 sur les peines planchers et la récidive (vie-publique.fr)', url: 'https://www.vie-publique.fr/loi/20500-peines-planchers-recidive-justice-des-majeurs-et-des-mineurs' }],
  prison: [{ titre: 'Quelle est la population pénitentiaire en France ? (vie-publique.fr)', url: 'https://www.vie-publique.fr/fiches/268774-quelle-est-la-population-penitentiaire' }],
  policeQuotidien: [{ titre: 'De la police de proximité à la police de sécurité du quotidien (vie-publique.fr)', url: 'https://www.vie-publique.fr/en-bref/19840-de-la-police-de-proximite-la-police-de-securite-du-quotidien' }],
  narcotrafic: [{ titre: 'La loi pour sortir la France du piège du narcotrafic (vie-publique.fr)', url: 'https://www.vie-publique.fr/loi/297230-narcotrafic-proposition-de-loi-sortir-du-piege-du-trafic-de-drogue' }],
  precariteEnergetique: [{ titre: 'Lutte contre la précarité énergétique : chèque énergie, aides à la rénovation (ecologie.gouv.fr)', url: 'https://www.ecologie.gouv.fr/politiques-publiques/lutte-contre-precarite-energetique-cheque-energie-aides-renovation-energetique' }],
  eolienMer: [{ titre: "L'éolien en mer (ecologie.gouv.fr)", url: 'https://www.ecologie.gouv.fr/politiques-publiques/eolien-mer' }],
  bouclierTarifaire: [{ titre: "Le bouclier tarifaire pour l'électricité (ecologie.gouv.fr)", url: 'https://www.ecologie.gouv.fr/politiques-publiques/bouclier-tarifaire-lelectricite' }],
  ecophyto: [{ titre: "Le plan Écophyto de réduction des pesticides (agriculture.gouv.fr)", url: 'https://agriculture.gouv.fr/le-plan-ecophyto-quest-ce-que-cest' }],
  ecoleElementaire: [{ titre: "Programmes et horaires de l'école élémentaire (education.gouv.fr)", url: 'https://www.education.gouv.fr/programmes-et-horaires-l-ecole-elementaire-9011' }],
  uniforme: [{ titre: "L'expérimentation de la tenue vestimentaire commune à l'école (education.gouv.fr)", url: 'https://www.education.gouv.fr/experimentation-de-la-tenue-vestimentaire-commune-dans-les-ecoles-et-les-etablissements-scolaires-le-416779' }],
  remunerationEnseignants: [{ titre: 'La rémunération des enseignants (education.gouv.fr)', url: 'https://www.education.gouv.fr/la-remuneration-des-enseignants-7565' }],
  educationPrioritaire: [{ titre: "L'éducation prioritaire et les classes dédoublées (education.gouv.fr)", url: 'https://www.education.gouv.fr/l-education-prioritaire-3140' }],
  constructionUE: [{ titre: "Les étapes de la construction de l'Union européenne (vie-publique.fr)", url: 'https://www.vie-publique.fr/fiches/les-etapes-de-la-construction-de-lunion-europeenne' }],
  ukraine: [{ titre: 'La guerre en Ukraine et le soutien de la France (info.gouv.fr)', url: 'https://www.info.gouv.fr/grand-dossier/info-ukraine' }],
  budgetUE: [{ titre: 'Comment la France participe-t-elle au financement de l’UE ? (vie-publique.fr)', url: 'https://www.vie-publique.fr/fiches/20380-comment-la-france-participe-t-elle-au-financement-de-lue' }],
  marcheUnique: [{ titre: 'Le marché unique européen (vie-publique.fr)', url: 'https://www.vie-publique.fr/video/287705-video-le-marche-unique-europeen' }],
  regimes: [
    { titre: 'La 6e République (Wikipédia)', url: 'https://fr.wikipedia.org/wiki/Sixi%C3%A8me_R%C3%A9publique_(projet)' },
    { titre: 'Les régimes politiques depuis 1789 (vie-publique.fr)', url: 'https://www.vie-publique.fr/fiches/les-regimes-politiques-de-la-revolution-francaise-1958' },
  ],
  censure: [{ titre: 'Le recours à l\'article 49.3 de la Constitution (info.gouv.fr)', url: 'https://www.info.gouv.fr/actualite/l-article-49-3-comment-ca-marche' }],
  scrutin: [{ titre: 'Les différents modes de scrutin (vie-publique.fr)', url: 'https://www.vie-publique.fr/fiches/23948-quels-sont-les-differents-modes-de-scrutin' }],
  droitVote: [{ titre: 'Le droit de vote (vie-publique.fr)', url: 'https://www.vie-publique.fr/fiches/le-droit-de-vote' }],
  voteEtrangers: [{ titre: 'Les étrangers ont-ils le droit de vote ? (vie-publique.fr)', url: 'https://www.vie-publique.fr/fiches/23928-les-etrangers-ont-ils-le-droit-de-vote' }],
  retraitesHistoire: [{ titre: 'Les réformes des retraites de 1993 à 2023 (vie-publique.fr)', url: 'https://www.vie-publique.fr/eclairage/20111-retraites-les-differentes-reformes-de-1993-2023' }],
  isf: [{ titre: 'Suppression de l\'ISF : bilan sur la fiscalité du capital (vie-publique.fr)', url: 'https://www.vie-publique.fr/en-bref/281993-suppression-de-lisf-bilan-2021-sur-la-fiscalite-du-capital' }],
  loiImmigration: [{ titre: 'La loi immigration du 26 janvier 2024 (vie-publique.fr)', url: 'https://www.vie-publique.fr/loi/287993-loi-immigration-integration-asile-du-26-janvier-2024' }],
  epr2: [{ titre: 'La construction des réacteurs EPR2 (vie-publique.fr)', url: 'https://www.vie-publique.fr/en-bref/283969-construction-de-reacteurs-epr2-quel-cout-quels-risques' }],
  otan: [{ titre: 'La France et l\'OTAN (vie-publique.fr)', url: 'https://www.vie-publique.fr/discours-dans-lactualite/284158-l-otan-dans-les-discours-publics' }],
  parcoursup: [{ titre: 'Parcoursup, la plateforme d\'admission post-bac (service-public.gouv.fr)', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F23476' }],
  // ── Fiches officielles : numérique ──
  rgpd: [{ titre: 'Le RGPD, règlement général sur la protection des données (cnil.fr)', url: 'https://www.cnil.fr/fr/reglement-europeen-protection-donnees' }],
  ia: [{ titre: 'Intelligence artificielle : les enjeux pour les droits des personnes (cnil.fr)', url: 'https://www.cnil.fr/fr/intelligence-artificielle' }],
  reglementIA: [{ titre: 'Le règlement européen sur l\'intelligence artificielle (Commission européenne)', url: 'https://digital-strategy.ec.europa.eu/fr/policies/regulatory-framework-ai' }],
  reseauxSociaux: [{ titre: 'Protection des mineurs sur les réseaux sociaux, loi du 31 mai 2024 (legifrance.gouv.fr)', url: 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049663281' }],
  cloudSouverain: [{ titre: 'Le cloud souverain, enjeu stratégique (vie-publique.fr)', url: 'https://www.vie-publique.fr/en-bref/285862-le-cloud-souverain-enjeu-strategique-de-souverainete-numerique' }],
  cryptographie: [{ titre: 'Le chiffrement des communications, fiche ANSSI (cyber.gouv.fr)', url: 'https://cyber.gouv.fr/guide/crypto/fiche.html' }],
  cyber: [{ titre: 'La stratégie nationale de cyberdéfense (cyber.gouv.fr)', url: 'https://cyber.gouv.fr/la-strategie-nationale-de-cyberdefense' }],
  // ── Fiches officielles : religion & laïcité ──
  laicite: [{ titre: 'La laïcité à l\'École (education.gouv.fr)', url: 'https://www.education.gouv.fr/la-laicite-l-ecole-12482' }],
  religion1905: [{ titre: 'La loi du 9 décembre 1905 sur la séparation des Églises et de l\'État (vie-publique.fr)', url: 'https://www.vie-publique.fr/eclairage/19453-la-loi-du-9-decembre-1905-sur-la-separation-des-eglises-et-de-letat' }],
  cultes: [{ titre: 'Le régime juridique des cultes (interieur.gouv.fr)', url: 'https://www.interieur.gouv.fr/actualites/communique-de-presse/objet-et-regime-juridique-des-cultes' }],
  financementCultes: [{ titre: 'Le financement de la vie politique (vie-publique.fr)', url: 'https://www.vie-publique.fr/fiches/18771-le-financement-de-la-vie-politique' }],
  // ── Fiches officielles : politique internationale ──
  aideAuDeveloppement: [{ titre: 'La politique française de développement international (vie-publique.fr)', url: 'https://www.vie-publique.fr/eclairage/286111-politique-francaise-de-developpement-et-de-solidarite-internationale' }],
  onu: [{ titre: 'La France et les Nations unies (vie-publique.fr)', url: 'https://www.vie-publique.fr/fiches/20194-la-france-et-les-nations-unies' }],
}

// position: 1 = pour, 0 = nuancé, -1 = contre
export const QUESTIONS = [
  // ─── Économie & travail ───
  {
    id: 'smic',
    theme: 'economie',
    texte: 'Le SMIC devrait être porté à au moins 1 600 € net par mois.',
    info: 'smic',
    positions: {
      melenchon: { position: 1, source: 'Porter immédiatement le SMIC à 1600 euros net et indexer les salaires sur l\'inflation' },
      glucksmann: { position: 1, source: 'Augmenter le SMIC à 1600 euros net dans les deux ans' },
      attal: { position: 0, source: 'Faire monter les salaires via le travail (suppression du plafond d\'heures sup.), pas par une hausse administrative du SMIC' },
      philippe: { position: -1, source: 'Rééquilibrer le financement du modèle social ; pas de hausse obligatoire du SMIC' },
      lepen: { position: 0, source: 'Défense du pouvoir d\'achat (TVA 5,5 % sur l\'énergie) plutôt qu\'une hausse du SMIC' },
    },
  },
  {
    id: 'fortunes',
    theme: 'economie',
    texte: 'Les très hauts patrimoines devraient être davantage taxés (retour de l\'ISF ou équivalent).',
    info: 'isf',
    positions: {
      melenchon: { position: 1, source: 'Rétablir l\'ISF, instaurer la taxe Zucman (2 % sur les patrimoines de milliardaires)' },
      glucksmann: { position: 1, source: 'Taxation des superprofits, des ultra-riches et des méga-héritages pour augmenter les salaires' },
      attal: { position: -1, source: 'Refus des hausses d\'impôts ; frein d\'urgence sur les dépenses sociales' },
      philippe: { position: -1, source: 'Refus d\'augmenter les impôts des ménages et des PME ; 50 Md€ de baisses d\'impôts de production' },
      lepen: { position: 0, source: 'Transformer l\'IFI en impôt sur la fortune financière' },
    },
  },
  {
    id: 'travail',
    theme: 'economie',
    texte: 'La durée légale du travail de 35 heures devrait être assouplie (modulation, heures supplémentaires facilitées).',
    info: 'travail35h',
    positions: {
      melenchon: { position: -1, source: 'Rétablir les 35 heures et passer aux 32 heures dans les métiers pénibles' },
      glucksmann: { position: -1, source: 'Rééquilibrer la taxation du travail et du capital pour que le travail paie, sans allonger le temps de travail' },
      attal: { position: 1, source: 'Supprimer le plafond d\'heures supplémentaires (220 h/an) ; réforme du chômage incitant au travail' },
      philippe: { position: 1, source: 'Sortir des 35h au libre choix des entreprises ; 2h de plus/semaine exonérées (~1 000 €/an)' },
      lepen: { position: 0, source: 'Pas d\'allongement du temps de travail ; priorité à la baisse des prix (TVA énergie)' },
    },
  },
  {
    id: 'impots',
    theme: 'economie',
    texte: 'Les impôts des ménages devraient être baissés, même si cela implique de réduire des services publics.',
    info: 'impotsRevenu',
    positions: {
      melenchon: { position: -1, source: 'Augmenter les recettes (ISF, taxe Zucman) pour financer les services publics ; pas de baisse d\'impôts' },
      glucksmann: { position: -1, source: 'Fiscalité des ultra-riches et des superprofits plutôt que baisses d\'impôts' },
      attal: { position: 1, source: 'Baisse des impôts et de la dépense publique ; réarmement économique' },
      philippe: { position: 1, source: '50 Md€ de baisses d\'impôts de production, impôt plancher sur les hauts revenus' },
      lepen: { position: 0, source: 'Baisse ciblée (TVA énergie) plutôt que baisse générale des impôts' },
    },
  },
  {
    id: 'dettes',
    theme: 'economie',
    texte: 'Réduire la dette et les déficits publics doit être la priorité absolue, même si cela impose des coupes budgétaires.',
    info: 'dettePublique',
    positions: {
      melenchon: { position: -1, source: 'Plan d\'investissements de 200 Md€ ; la discipline budgétaire n\'est pas la priorité' },
      glucksmann: { position: -1, source: 'Investir massivement (écologie, défense, salaires), financé par les ultra-riches' },
      attal: { position: 1, source: 'Désendettement, frein d\'urgence sur les dépenses sociales' },
      philippe: { position: 1, source: 'Règle d\'or budgétaire inscrite dans la Constitution, retour sous 3 % de déficit' },
      lepen: { position: 0, source: 'Réduire la dépense (Europe, immigration, fraude) sans austérité sur les retraites' },
    },
  },
  // ─── Retraites ───
  {
    id: 'retraite',
    theme: 'retraites',
    texte: 'Il faut abroger la réforme des retraites de 2023.',
    info: 'retraite2023',
    positions: {
      melenchon: { position: 1, source: 'Abroger la réforme de 2023 et rétablir la retraite à 60 ans (40 annuités)' },
      glucksmann: { position: 1, source: 'Abroger la réforme des retraites de 2023, âge légal à 62 ans' },
      attal: { position: -1, source: 'Défend un système universel avec durée de cotisation, décote/surcote' },
      philippe: { position: -1, source: 'Porter progressivement l\'âge de départ à 65 ans et la durée de cotisation à 45 ans' },
      lepen: { position: 1, source: 'Retraite à 60 ans pour ceux qui ont commencé avant 20 ans (40 annuités)' },
    },
  },
  {
    id: 'capitalisation',
    theme: 'retraites',
    texte: 'Une part de retraite par capitalisation devrait être généralisée pour compléter le système par répartition.',
    info: 'retraitesHistoire',
    positions: {
      melenchon: { position: -1, source: 'Système par répartition exclusivement, refus de la capitalisation' },
      glucksmann: { position: -1, source: 'Maintien de la répartition, sans capitalisation' },
      attal: { position: 1, source: 'Je veux également introduire une part de capitalisation' },
      philippe: { position: 1, source: 'Généraliser à tous les salariés la retraite par capitalisation collective' },
      lepen: { position: -1, source: 'Maintien du système par répartition' },
    },
  },
  {
    id: 'age65',
    theme: 'retraites',
    texte: 'L\'âge légal de départ à la retraite devrait être relevé à 65 ans et au-delà.',
    info: 'retraite2023',
    positions: {
      melenchon: { position: -1, source: 'Retraite à 60 ans (40 annuités)' },
      glucksmann: { position: -1, source: 'Âge légal à 62 ans, départs anticipés selon la pénibilité' },
      attal: { position: 0, source: 'Système universel piloté par la durée de cotisation ; pas de nouvel âge légal annoncé' },
      philippe: { position: 1, source: 'Porter progressivement l\'âge de départ à 65 ans et la durée de cotisation à 45 ans' },
      lepen: { position: -1, source: 'Pas d\'augmentation de l\'âge légal ; retraite à 60 ans pour carrières longues' },
    },
  },
  {
    id: 'petites_retraites',
    theme: 'retraites',
    texte: 'Les petites retraites doivent être fortement revalorisées, y compris au-delà de l\'inflation.',
    info: 'retraite2023',
    positions: {
      melenchon: { position: 1, source: 'Porter les petites retraites au niveau du SMIC' },
      glucksmann: { position: 1, source: 'Revalorisation des petites retraites et garantie d\'un niveau décent' },
      attal: { position: 0, source: 'Revalorisation du minimum contributif déjà engagée ; pas de mesure nouvelle annoncée' },
      philippe: { position: 0, source: 'Indexation sur l\'inflation ; pas de revalorisation ciblée nouvelle' },
      lepen: { position: 1, source: 'Revaloriser les petites retraites jusqu\'à 1 200 € minimum' },
    },
  },
  {
    id: 'penibilite',
    theme: 'retraites',
    texte: 'Les départs anticipés pour pénibilité au travail doivent être élargis et facilités.',
    info: 'retraite2023',
    positions: {
      melenchon: { position: 1, source: 'Départ anticipé pour pénibilité, 32 heures dans les métiers pénibles' },
      glucksmann: { position: 1, source: 'Départs anticipés selon la pénibilité des carrières' },
      attal: { position: 0, source: 'Pas de mesure phare sur la pénibilité annoncée' },
      philippe: { position: 0, source: 'Pas de mesure phare sur la pénibilité annoncée' },
      lepen: { position: 0, source: 'Retraite à 60 ans pour ceux qui ont commencé à travailler jeunes' },
    },
  },
  // ─── Institutions ───
  {
    id: 'sixieme',
    theme: 'institutions',
    texte: 'La France devrait remplacer la 5e République par une 6e République, avec une nouvelle Constitution.',
    info: 'regimes',
    positions: {
      melenchon: { position: 1, source: 'Convoquer une assemblée constituante pour la 6e République' },
      glucksmann: { position: 0, source: 'Réformer la Constitution (investiture du Premier ministre, article 16) sans changer de République' },
      attal: { position: -1, source: 'Réformes (référendum annuel, spoiler system) dans le cadre de la 5e République' },
      philippe: { position: -1, source: 'Pas de changement de République ; réformes ciblées (règle d\'or, proportionnelle)' },
      lepen: { position: 0, source: 'RIC et proportionnelle, sans changer de République' },
    },
  },
  {
    id: 'censure493',
    theme: 'institutions',
    texte: 'Le gouvernement devrait devoir obtenir le vote des députés pour adopter une loi (suppression du 49.3).',
    info: 'censure',
    positions: {
      melenchon: { position: 1, source: 'Abolir le 49.3' },
      glucksmann: { position: 1, source: 'Fin du 49.3 et de l\'article 16' },
      attal: { position: 0, source: 'Pas de suppression annoncée ; référendum annuel dans son cadre' },
      philippe: { position: 0, source: 'Pas de suppression annoncée ; priorité à la règle d\'or budgétaire' },
      lepen: { position: 0, source: 'Priorité au RIC plutôt qu\'à la suppression du 49.3' },
    },
  },
  {
    id: 'proportionnelle',
    theme: 'institutions',
    texte: 'Les députés devraient être élus, au moins en partie, à la proportionnelle.',
    info: 'scrutin',
    positions: {
      melenchon: { position: 1, source: 'Proportionnelle intégrale pour l\'élection de l\'Assemblée' },
      glucksmann: { position: 1, source: 'Proportionnelle pour l\'élection des députés' },
      attal: { position: 0, source: 'Pas de proposition de proportionnelle annoncée' },
      philippe: { position: 1, source: 'Dose de proportionnelle' },
      lepen: { position: 1, source: 'Proportionnelle' },
    },
  },
  {
    id: 'vote16',
    theme: 'institutions',
    texte: 'Le droit de vote devrait être ouvert dès 16 ans.',
    info: 'droitVote',
    positions: {
      melenchon: { position: 1, source: 'Droit de vote à 16 ans pour tous les scrutins, reconnaissance du vote blanc' },
      glucksmann: { position: 1, source: 'Ouvrir le droit de vote à 16 ans' },
      attal: { position: -1, source: 'Aucune proposition d\'abaissement à 16 ans' },
      philippe: { position: -1, source: 'Opposé à l\'abaissement de l\'âge du vote' },
      lepen: { position: -1, source: 'Opposé au vote à 16 ans' },
    },
  },
  {
    id: 'vote_etrangers',
    theme: 'institutions',
    texte: 'Les étrangers résidents en situation régulière devraient pouvoir voter aux élections locales.',
    info: 'voteEtrangers',
    positions: {
      melenchon: { position: 1, source: 'Instituer le droit de vote des étrangers aux élections locales' },
      glucksmann: { position: 1, source: 'Ouvrir le droit de vote aux étrangers extra-communautaires aux élections locales' },
      attal: { position: -1, source: 'Opposé au vote des étrangers non-UE' },
      philippe: { position: -1, source: 'Le groupe Horizons s\'oppose au droit de vote des étrangers aux élections locales' },
      lepen: { position: -1, source: 'Opposé au vote des étrangers ; priorité nationale' },
    },
  },
  // ─── Immigration ───
  {
    id: 'immigration_quotas',
    theme: 'immigration',
    texte: 'L\'immigration devrait être fortement réduite, avec des quotas annuels votés par le Parlement.',
    info: 'loiImmigration',
    positions: {
      melenchon: { position: -1, source: 'Politique migratoire humaniste : régularisations, voies légales et sûres' },
      glucksmann: { position: -1, source: 'Voies légales d\'immigration de travail, abrogation de la loi immigration de 2024' },
      attal: { position: 1, source: 'Préférence travail : quotas limitatifs votés par le Parlement' },
      philippe: { position: 1, source: 'Diviser par deux l\'immigration, quotas migratoires votés' },
      lepen: { position: 1, source: 'Réduction drastique de l\'immigration, priorité nationale' },
    },
  },
  {
    id: 'asile',
    theme: 'immigration',
    texte: 'Le droit d\'asile et le regroupement familial doivent être fortement restreints.',
    info: 'asile',
    positions: {
      melenchon: { position: -1, source: 'Abroger les dernières lois asile et immigration, accès à l\'AME, accueil digne' },
      glucksmann: { position: -1, source: 'Abrogation de la loi immigration de 2024, fin du règlement Dublin' },
      attal: { position: 1, source: 'Regroupement familial mieux encadré, réforme de Schengen' },
      philippe: { position: 1, source: 'Suspension du regroupement familial, liste de pays sûrs' },
      lepen: { position: 1, source: 'Asile traité à l\'étranger, restrictions fortes' },
    },
  },
  {
    id: 'expulsion',
    theme: 'immigration',
    texte: 'Les étrangers en situation irrégulière ou délinquants devraient être systématiquement expulsés.',
    info: 'eloignement',
    positions: {
      melenchon: { position: -1, source: 'Régularisation des travailleurs, étudiants, parents d\'enfants scolarisés ; titre de séjour de 10 ans' },
      glucksmann: { position: -1, source: 'Refus de l\'externalisation des politiques migratoires ; accords de réadmission négociés' },
      attal: { position: 0, source: 'Réforme de Schengen : refoulement aux frontières possible, lutte contre l\'immigration irrégulière' },
      philippe: { position: 1, source: 'Expulsion immédiate et fin des aides sociales pour les étrangers délinquants' },
      lepen: { position: 1, source: 'Expulsion systématique des clandestins, délinquants et criminels étrangers' },
    },
  },
  {
    id: 'regularisation',
    theme: 'immigration',
    texte: 'Les travailleurs étrangers en situation irrégulière devraient être régularisés, notamment dans les métiers en tension.',
    info: 'loiImmigration',
    positions: {
      melenchon: { position: 1, source: 'Régularisation des travailleurs, étudiants et parents d\'enfants scolarisés' },
      glucksmann: { position: 1, source: 'Régularisation dans les métiers en tension, régularisation humaniste' },
      attal: { position: -1, source: 'Refus des régularisations massives ; immigration strictement liée au travail' },
      philippe: { position: -1, source: 'Pas de régularisation générale annoncée' },
      lepen: { position: -1, source: 'Refus des régularisations, priorité nationale à l\'embauche' },
    },
  },
  {
    id: 'priorite_nationale',
    theme: 'immigration',
    texte: 'Les aides sociales et logements sociaux devraient être réservés en priorité aux Français.',
    info: 'loiImmigration',
    positions: {
      melenchon: { position: -1, source: 'Aides sociales universelles basées sur la résidence, pas sur la nationalité' },
      glucksmann: { position: -1, source: 'Refus de la préférence nationale' },
      attal: { position: 0, source: 'Conditionner certaines aides à la maîtrise du français et au travail, sans préférence nationale' },
      philippe: { position: 0, source: 'Fin des aides sociales pour les étrangers délinquants, sans préférence nationale générale' },
      lepen: { position: 1, source: 'Priorité nationale : aides sociales et logements réservés aux Français' },
    },
  },
  // ─── Sécurité & justice ───
  {
    id: 'justice',
    theme: 'securite',
    texte: 'La justice doit être beaucoup plus ferme : peines planchers, fin des aménagements de peine.',
    info: 'peinesPlanchers',
    positions: {
      melenchon: { position: -1, source: 'Régulation carcérale contre la surpopulation, police de proximité, interdiction des LBD' },
      glucksmann: { position: -1, source: 'Police de proximité, prévention de la délinquance, Maisons du droit et de la justice' },
      attal: { position: 1, source: 'Fermeté sur les mineurs récidivistes, réponse pénale immédiate' },
      philippe: { position: 1, source: 'Peines planchers pour les infractions graves, suppression du juge d\'application des peines' },
      lepen: { position: 1, source: 'Rétablir les peines planchers, supprimer les réductions/aménagements de peine' },
    },
  },
  {
    id: 'prison',
    theme: 'securite',
    texte: 'Il faut construire massivement de nouvelles places de prison.',
    info: 'prison',
    positions: {
      melenchon: { position: -1, source: 'Régulation carcérale : réduire la population carcérale, alternatives à l\'emprisonnement' },
      glucksmann: { position: 0, source: 'Priorité à la prévention et aux Maisons du droit, pas à un plan carcéral massif' },
      attal: { position: 1, source: 'Construire davantage de places de prison (opérations d\'intérêt national)' },
      philippe: { position: 1, source: 'Programme carcéral ambitieux, places supplémentaires' },
      lepen: { position: 1, source: '85 000 places de prison' },
    },
  },
  {
    id: 'police',
    theme: 'securite',
    texte: 'Il faut renforcer les moyens et les prérogatives des forces de l\'ordre (présomption de légitime défense).',
    info: 'policeQuotidien',
    positions: {
      melenchon: { position: -1, source: 'Démanteler les BAC et BRAV-M, interdire tasers et grenades de désencerclement, désescalade' },
      glucksmann: { position: 0, source: 'Police de proximité moderne + muscler les moyens d\'enquête contre le narcotrafic' },
      attal: { position: 1, source: 'Soutien aux forces de l\'ordre, réarmement du pays, lutte contre l\'insécurité' },
      philippe: { position: 1, source: 'État d\'urgence narco avec moyens d\'exception, reconnaissance faciale ciblée' },
      lepen: { position: 1, source: 'Présomption de légitime défense pour les forces de l\'ordre' },
    },
  },
  {
    id: 'narco',
    theme: 'securite',
    texte: 'Il faut des moyens d\'exception contre le narcotrafic (état d\'urgence narco, reconnaissance faciale ciblée).',
    info: 'narcotrafic',
    positions: {
      melenchon: { position: -1, source: 'Refus des régimes d\'exception ; traiter les causes sociales et l\'argent du narcotrafic' },
      glucksmann: { position: 0, source: 'Renforcer les moyens d\'enquête et le parquet européen contre le narcotrafic, sans régime d\'exception' },
      attal: { position: 1, source: 'Lutte sans relâche contre le narco, moyens renforcés' },
      philippe: { position: 1, source: 'État d\'urgence narco avec moyens d\'exception' },
      lepen: { position: 1, source: 'Fermeté totale contre le narcotrafic' },
    },
  },
  {
    id: 'proximite',
    theme: 'securite',
    texte: 'Il faut développer la police de proximité et la prévention, plutôt que la seule répression.',
    info: 'policeQuotidien',
    positions: {
      melenchon: { position: 1, source: 'Police de proximité, désescalade, fin des BAC' },
      glucksmann: { position: 1, source: 'Police de proximité, prévention de la délinquance' },
      attal: { position: -1, source: 'Priorité à la sanction et à la réponse pénale immédiate' },
      philippe: { position: 0, source: 'Ordre régalien assumé ; pas de police de proximité comme priorité' },
      lepen: { position: -1, source: 'Priorité aux effectifs et à la fermeté, pas à la proximité' },
    },
  },
  // ─── Écologie & énergie ───
  {
    id: 'nucleaire',
    theme: 'ecologie',
    texte: 'De nouveaux réacteurs nucléaires (EPR) devraient être construits en France.',
    info: 'epr2',
    positions: {
      melenchon: { position: -1, source: 'Sortir du nucléaire : abandonner les projets d\'EPR, planifier le démantèlement' },
      glucksmann: { position: 1, source: 'Mix décarboné : conforter le nucléaire (sûreté + nouvelles unités) et renouvelables massives' },
      attal: { position: 1, source: 'Dissuasion nucléaire, sortir des énergies fossiles, électricité massive' },
      philippe: { position: 1, source: 'Lancer 8 EPR supplémentaires (en plus des 6 prévus) et développer les renouvelables' },
      lepen: { position: 1, source: 'Relancer la filière nucléaire et hydroélectrique, arrêter les projets éoliens' },
    },
  },
  {
    id: 'ecologie_sociale',
    theme: 'ecologie',
    texte: 'La transition écologique devrait être financée massivement par l\'État (rénovation, transports publics).',
    info: 'precariteEnergetique',
    positions: {
      melenchon: { position: 1, source: 'Plan de 200 Md€ d\'investissements écologiques, -65 % d\'émissions en 2030, 700 000 isolations/an' },
      glucksmann: { position: 1, source: 'Grande loi Climat (-90 % en 2040), bouclier climat, fin des plastiques jetables en 2030' },
      attal: { position: 1, source: 'Tripler le rythme de réduction des émissions, rénovation thermique massive, neutre en 2050' },
      philippe: { position: 0, source: 'Écologie à impact : décarbonation ciblée, adaptation au chaud, pas de contraintes nouvelles' },
      lepen: { position: -1, source: 'Rendre aux ménages les 5 Md€ de subventions aux éoliennes, démantèlement progressif' },
    },
  },
  {
    id: 'eoliennes',
    theme: 'ecologie',
    texte: 'Il faut stopper le développement des éoliennes, notamment en mer.',
    info: 'eolienMer',
    positions: {
      melenchon: { position: -1, source: 'Développement des renouvelables (solaire, éolien) dans le plan de bifurcation écologique' },
      glucksmann: { position: -1, source: 'Renouvelables massives : éolien, solaire, hydrogène vert' },
      attal: { position: -1, source: 'Poursuite du développement des renouvelables aux côtés du nucléaire' },
      philippe: { position: 0, source: 'Écologie à impact, pas d\'arrêt des éoliennes' },
      lepen: { position: 1, source: 'Arrêter les projets éoliens, rendre aux ménages les 5 Md€ de subventions' },
    },
  },
  {
    id: 'bouclier_energie',
    theme: 'ecologie',
    texte: 'L\'État doit continuer de plafonner les prix de l\'énergie (bouclier tarifaire), même si cela coûte cher aux finances publiques.',
    info: 'bouclierTarifaire',
    positions: {
      melenchon: { position: 1, source: 'Instaurer une première tranche gratuite d\'électricité, d\'eau et de gaz' },
      glucksmann: { position: 1, source: 'Bouclier énergie et bouclier sobriété pour protéger les ménages' },
      attal: { position: 0, source: 'Bouclier allégé, ciblé sur les ménages modestes' },
      philippe: { position: -1, source: 'Les prix doivent refléter les coûts réels ; pas de bouclier permanent' },
      lepen: { position: 1, source: 'TVA 5,5 % sur l\'énergie, remboursement des carburants' },
    },
  },
  {
    id: 'agriculture',
    theme: 'ecologie',
    texte: 'Les pratiques agricoles industrielles (élevages intensifs, pesticides les plus dangereux) devraient être interdites ou fortement réduites.',
    info: 'ecophyto',
    positions: {
      melenchon: { position: 1, source: 'Interdire l\'élevage intensif, fermer les fermes-usines, éradiquer les pesticides dangereux' },
      glucksmann: { position: 1, source: 'Réduction des pesticides, bien-être animal, réforme de l\'agriculture intensive' },
      attal: { position: 0, source: 'Accompagner les agriculteurs sans interdictions massives annoncées' },
      philippe: { position: 0, source: 'Écologie à impact : décarbonation ciblée, pas d\'interdictions massives' },
      lepen: { position: -1, source: 'Défense des agriculteurs et de la souveraineté alimentaire, remboursement du gasoil' },
    },
  },
  // ─── Éducation ───
  {
    id: 'ecole',
    theme: 'education',
    texte: 'L\'école doit revenir aux fondamentaux et à l\'autorité (discipline, exigence) plutôt qu\'à la pédagogie.',
    info: 'ecoleElementaire',
    positions: {
      melenchon: { position: -1, source: 'Gratuité réelle, effectifs réduits, accès sans sélection au supérieur' },
      glucksmann: { position: 0, source: 'Revaloriser les enseignants, mixité sociale, module Médias et Influence' },
      attal: { position: 1, source: 'Rétablir le Choc des savoirs : fondamentaux, exigence, niveau' },
      philippe: { position: 1, source: 'Chefs d\'établissement patrons de l\'école : savoirs fondamentaux, exigence' },
      lepen: { position: 1, source: 'Français/maths/histoire au cœur des apprentissages, exigence' },
    },
  },
  {
    id: 'uniforme',
    theme: 'education',
    texte: 'L\'uniforme devrait être généralisé à l\'école, au collège et au lycée.',
    info: 'uniforme',
    positions: {
      melenchon: { position: -1, source: 'Contre l\'uniforme : pas de mesure de ce type dans le programme' },
      glucksmann: { position: -1, source: 'Pas d\'uniforme dans le programme' },
      attal: { position: 1, source: 'A expérimenté l\'uniforme au collège et souhaite l\'étendre' },
      philippe: { position: 1, source: 'Uniforme possible, uniformisation stricte des règles' },
      lepen: { position: 1, source: 'Uniforme au primaire et au collège' },
    },
  },
  {
    id: 'enseignants',
    theme: 'education',
    texte: 'Les salaires des enseignants devraient être fortement revalorisés (vers la moyenne européenne).',
    info: 'remunerationEnseignants',
    positions: {
      melenchon: { position: 1, source: 'Indexation des salaires sur l\'inflation dans la fonction publique' },
      glucksmann: { position: 1, source: 'Revalorisation continue et planifiée des enseignants sur 5 ans (rattrapage OCDE)' },
      attal: { position: 1, source: 'Mieux rémunérer les professeurs avec les moyens de la baisse démographique' },
      philippe: { position: 1, source: '+20 % de rémunération moyenne des enseignants sur le quinquennat' },
      lepen: { position: 1, source: 'Revaloriser les salaires des enseignants et refonder leur formation' },
    },
  },
  {
    id: 'parcoursup',
    theme: 'education',
    texte: 'Parcoursup devrait être profondément réformé pour garantir l\'accès aux études sans sélection à l\'université.',
    info: 'parcoursup',
    positions: {
      melenchon: { position: 1, source: 'Supprimer Parcoursup, accès de droit au supérieur pour tout bachelier' },
      glucksmann: { position: 0, source: 'Réformer l\'accompagnement et l\'orientation, pas d\'abolition annoncée' },
      attal: { position: -1, source: 'Choc des savoirs, démassifier le supérieur : garder la sélection' },
      philippe: { position: -1, source: 'Maintien de la sélection à l\'entrée du supérieur' },
      lepen: { position: 0, source: 'Refonte de l\'orientation, pas de suppression annoncée' },
    },
  },
  {
    id: 'effectifs',
    theme: 'education',
    texte: 'Il faut réduire fortement le nombre d\'élèves par classe, en priorité dans les quartiers populaires.',
    info: 'educationPrioritaire',
    positions: {
      melenchon: { position: 1, source: 'Effectifs réduits à l\'école primaire, classes ciblées REP+' },
      glucksmann: { position: 1, source: 'Réduire les effectifs, notamment en éducation prioritaire' },
      attal: { position: 0, source: 'Priorité au niveau et aux savoirs, pas aux effectifs' },
      philippe: { position: 0, source: 'Pas de mesure phare sur les effectifs' },
      lepen: { position: 0, source: 'Priorité aux fondamentaux et à la discipline' },
    },
  },
  // ─── Europe & international ───
  {
    id: 'europe',
    theme: 'europe',
    texte: 'La France doit approfondir la construction européenne (fédéralisme, fonds communs) plutôt que renégocier sa place.',
    info: 'constructionUE',
    positions: {
      melenchon: { position: -1, source: 'Désobéir aux traités : refus des normes UE incompatibles' },
      glucksmann: { position: 1, source: 'États-Unis d\'Europe, fonds européen de défense 500 Md€, traité de réunification' },
      attal: { position: 1, source: 'États-Unis d\'Europe via référendum européen, marché unique des capitaux, défense commune' },
      philippe: { position: 1, source: 'Union européenne des marchés de capitaux, protection du marché UE' },
      lepen: { position: -1, source: 'Baisse de la contribution française à l\'UE, sortie du marché européen de l\'électricité' },
    },
  },
  {
    id: 'ukraine',
    theme: 'europe',
    texte: 'La France doit continuer à soutenir l\'Ukraine, y compris par une aide militaire, jusqu\'au retrait des troupes russes des territoires occupés.',
    info: 'ukraine',
    positions: {
      melenchon: { position: -1, source: 'Cessez-le-feu et négociations diplomatiques, refus de l\'escalade' },
      glucksmann: { position: 1, source: 'Augmenter drastiquement l\'aide militaire à l\'Ukraine, première ligne de défense' },
      attal: { position: 1, source: 'Continuer sans relâche à soutenir l\'Ukraine, amplifier le réarmement' },
      philippe: { position: 1, source: 'Réaffirmé son soutien à Kiev au nom des intérêts français' },
      lepen: { position: -1, source: 'Priorité aux intérêts nationaux, refus de l\'envoi de troupes' },
    },
  },
  {
    id: 'otan',
    theme: 'europe',
    texte: 'La France devrait sortir du commandement intégré de l\'OTAN.',
    info: 'otan',
    positions: {
      melenchon: { position: 1, source: 'Sortie du commandement intégré de l\'OTAN, non-alignement' },
      glucksmann: { position: -1, source: 'Renforcer l\'OTAN et bâtir l\'Europe de la défense en son sein' },
      attal: { position: -1, source: 'Maintien dans l\'OTAN, réarmement aux côtés des alliés' },
      philippe: { position: -1, source: 'Atlantisme assumé, allié fidèle de l\'OTAN' },
      lepen: { position: 1, source: 'Sortie du commandement intégré, refus d\'être entraîné dans des conflits extérieurs' },
    },
  },
  {
    id: 'budget_ue',
    theme: 'europe',
    texte: 'La contribution française au budget européen doit être réduite.',
    info: 'budgetUE',
    positions: {
      melenchon: { position: 0, source: 'Désobéir aux traités et renégocier, sans réduire unilatéralement la contribution' },
      glucksmann: { position: -1, source: 'Fonds communs européens (défense, climat) financés collectivement' },
      attal: { position: -1, source: 'Approfondir le budget européen et les fonds communs' },
      philippe: { position: -1, source: 'Approfondir les marchés de capitaux et le financement européen' },
      lepen: { position: 1, source: 'Baisse de la contribution française à l\'UE' },
    },
  },
  {
    id: 'buy_european',
    theme: 'europe',
    texte: 'L\'Europe doit protéger son industrie : préférence européenne dans les marchés publics (Buy European Act).',
    info: 'marcheUnique',
    positions: {
      melenchon: { position: 0, source: 'Préférence nationale française plutôt qu\'européenne' },
      glucksmann: { position: 1, source: 'Buy European Act, préférence européenne dans les commandes publiques' },
      attal: { position: 1, source: 'Préférence européenne, réindustrialisation' },
      philippe: { position: 1, source: 'Buy European Tech Act, protection du marché UE' },
      lepen: { position: 0, source: 'Préférence nationale française plutôt qu\'européenne' },
    },
  },

// ── Nouvelles questions (passage à 100 questions, 10 par thème) ──
  {
    id: 'protections_sociales',
    theme: 'economie',
    texte: 'La protection sociale (santé, famille, logement) devrait être étendue et renforcée, même si cela augmente les cotisations.',
    info: 'impotsRevenu',
    positions: {
      melenchon: { position: 1, source: 'Élargir la protection sociale, remboursement à 100 % des soins' },
      glucksmann: { position: 1, source: 'Étendre la protection sociale, santé pour tous' },
      attal: { position: 0, source: 'Renforcer le travail plutôt que la dépense sociale' },
      philippe: { position: -1, source: 'Réduire la dépense sociale pour baisser la dette' },
      lepen: { position: 0, source: 'Défendre les retraites et la santé, mais sans hausse de cotisations' }
    },
  },
  {
    id: 'pme',
    theme: 'economie',
    texte: 'Les charges et impôts des PME et artisans devraient être fortement allégés.',
    info: 'travail35h',
    positions: {
      melenchon: { position: 0, source: 'Soutien aux TPE/PME via la commande publique, pas de cadeaux fiscaux généralisés' },
      glucksmann: { position: 1, source: 'Baisse ciblée des charges sur les PME manufacturières' },
      attal: { position: 1, source: 'Baisse des impôts de production pour les entreprises qui produisent en France' },
      philippe: { position: 1, source: '50 Md€ de baisses d\'impôts de production' },
      lepen: { position: 1, source: 'Exonérations de charges pour les TPE et l\'artisanat' }
    },
  },
  {
    id: 'pouvoir_achat_tva',
    theme: 'economie',
    texte: 'Il faut baisser la TVA sur les produits de première nécessité (alimentation, énergie) pour redonner du pouvoir d\'achat.',
    info: 'impotsRevenu',
    positions: {
      melenchon: { position: 0, source: 'Baisser la TVA sur les produits essentiels, surtout via salaires' },
      glucksmann: { position: 0, source: 'Cibler les ménages modestes plutôt que la TVA' },
      attal: { position: 0, source: 'Préférer l\'exonération d\'heures supplémentaires' },
      philippe: { position: -1, source: 'Refus de baisser les recettes fiscales' },
      lepen: { position: 1, source: 'TVA 5,5 % sur l\'énergie et les produits de première nécessité' }
    },
  },
  {
    id: 'marchandise_finance',
    theme: 'economie',
    texte: 'Il faut encadrer strictement la finance : taxer les transactions financières et séparer les banques de dépôt et d\'affaires.',
    info: 'dettePublique',
    positions: {
      melenchon: { position: 1, source: 'Séparer les banques, taxer les transactions financières' },
      glucksmann: { position: 0, source: 'Encadrer la finance, mais sans séparation forcée' },
      attal: { position: -1, source: 'Assumer la place de Paris, pas de taxe supplémentaire' },
      philippe: { position: -1, source: 'Pas de nouvelle taxation de la finance' },
      lepen: { position: 0, source: 'Taxe sur les transactions, sans séparation bancaire' }
    },
  },
  {
    id: 'industrialisation',
    theme: 'economie',
    texte: 'L\'État doit piloter une politique industrielle volontariste (réindustrialisation, régalien étendu à l\'économie).',
    info: 'marcheUnique',
    positions: {
      melenchon: { position: 1, source: 'Planification écologique, réquisitions et pôles publics industriels' },
      glucksmann: { position: 1, source: 'Réindustrialiser par l\'Europe-puissance et l\'investissement' },
      attal: { position: 1, source: 'Réindustrialiser la France, \'France qui produit\'' },
      philippe: { position: 1, source: 'Réindustrialisation, attraction des investissements' },
      lepen: { position: 0, source: 'Réindustrialisation aidée, mais sans étatisation' }
    },
  },
  {
    id: 'indexation_retraites',
    theme: 'retraites',
    texte: 'Les retraites devraient être indexées chaque année sur l\'inflation, par obligation légale.',
    info: 'retraite2023',
    positions: {
      melenchon: { position: 1, source: 'Indexation légale des retraites sur l\'inflation' },
      glucksmann: { position: 0, source: 'Indexer les petites retraites sur l\'inflation' },
      attal: { position: 0, source: 'Revalorisation au cas par cas, sous réserve budgétaire' },
      philippe: { position: -1, source: 'Revalorisation conditionnée à la croissance, pas d\'indexation automatique' },
      lepen: { position: 1, source: 'Indexation sur l\'inflation garantie' }
    },
  },
  {
    id: 'retraite_jeunes',
    theme: 'retraites',
    texte: 'Le système de retraites par répartition devrait être maintenu comme principe central du financement des pensions.',
    info: 'retraitesHistoire',
    positions: {
      melenchon: { position: 0, source: 'Financer par le capital et les hauts revenus, pas par les jeunes' },
      glucksmann: { position: 0, source: 'Partage équilibré, pas de report sur les jeunes' },
      attal: { position: 0, source: 'Refus de la \'dette morale\' mais fin de la surindexation' },
      philippe: { position: 1, source: 'Assumer le fait que la surindexation actuelle est un transfert injuste vers les aînés' },
      lepen: { position: 0, source: 'Ne pas opposer les générations' }
    },
  },
  {
    id: 'fonds_pension',
    theme: 'retraites',
    texte: 'Il faut développer l\'épargne retraite et les fonds de pension par capitalisation en complément de la répartition.',
    info: 'capitalisation',
    positions: {
      melenchon: { position: -1, source: 'Refus des fonds de pension, défense de la répartition' },
      glucksmann: { position: -1, source: 'Refus des fonds de pension par répartition' },
      attal: { position: 0, source: 'Encourager l\'épargne retraite volontaire' },
      philippe: { position: 1, source: 'Développer la capitalisation et l\'épargne retraite' },
      lepen: { position: 0, source: 'Ne pas toucher au système par répartition' }
    },
  },
  {
    id: 'assurance_vieillesse',
    theme: 'retraites',
    texte: 'Le financement des retraites doit relever d\'une assurance sociale universelle, financée par l\'impôt ou la CSG, plutôt que par des cotisations salariales.',
    info: 'retraite2023',
    positions: {
      melenchon: { position: 1, source: 'Financer les retraites par l\'impôt, non par les salaires' },
      glucksmann: { position: 0, source: 'Cotisations et CSG, équilibre à trouver' },
      attal: { position: 0, source: 'CSG et cotisations, selon les besoins' },
      philippe: { position: -1, source: 'Financer par le travail, pas par l\'impôt' },
      lepen: { position: 0, source: 'CSG existante, pas d\'extension' }
    },
  },
  {
    id: 'cumul_retraite',
    theme: 'retraites',
    texte: 'Il faut autoriser pleinement le cumul emploi-retraite pour encourager les seniors actifs à travailler.',
    info: 'travail35h',
    positions: {
      melenchon: { position: 0, source: 'Possible, mais pas un objectif de report d\'âge' },
      glucksmann: { position: 1, source: 'Faciliter le cumul emploi-retraite' },
      attal: { position: 1, source: 'Cumul intégral emploi-retraite' },
      philippe: { position: 1, source: 'Cumul simplifié pour les seniors' },
      lepen: { position: 1, source: 'Cumul emploi-retraite facilité' }
    },
  },
  {
    id: 'referendum_initiative',
    theme: 'institutions',
    texte: 'Les citoyens doivent pouvoir déclencher un référendum d\'initiative citoyenne (RIC) en réunissant un nombre de signatures.',
    info: 'droitVote',
    positions: {
      melenchon: { position: 1, source: 'RIC à part entière dans la 6e République' },
      glucksmann: { position: 1, source: 'RIC pour l\'écologie et les grandes réformes' },
      attal: { position: 0, source: 'Pas de RIC général, mais référendum d\'initiative parlementaire' },
      philippe: { position: 0, source: 'Élargir le RIP parlementaire, pas citoyen' },
      lepen: { position: 1, source: 'RIC, référendum d\'initiative populaire' }
    },
  },
  {
    id: 'statut_elu',
    theme: 'institutions',
    texte: 'Il faut un vrai statut de l\'élu local : indemnités décentes, formation, protection, remplacement.',
    info: 'censure',
    positions: {
      melenchon: { position: 1, source: 'Statut de l\'élu et remboursement des frais' },
      glucksmann: { position: 1, source: 'Statut de l\'élu et aide à l\'exercice du mandat' },
      attal: { position: 0, source: 'Améliorer le statut de l\'élu sans révolutionner' },
      philippe: { position: 0, source: 'Statut de l\'élu, à titre d\'amélioration' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
  {
    id: 'cumul_mandats',
    theme: 'institutions',
    texte: 'Le non-cumul des mandats doit être élargi (locaux + nationaux) et strictement limité dans le temps.',
    info: 'droitVote',
    positions: {
      melenchon: { position: 1, source: 'Non-cumul total et limitation du nombre de mandats' },
      glucksmann: { position: 1, source: 'Non-cumul élargi' },
      attal: { position: 0, source: 'Non-cumul actuel suffisant, pas d\'extension' },
      philippe: { position: 0, source: 'Pas d\'extension du non-cumul' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
  {
    id: 'senat',
    theme: 'institutions',
    texte: 'Le Sénat doit être supprimé ou transformé en assemblée de représentation des territoires avec pouvoirs réduits.',
    info: 'regimes',
    positions: {
      melenchon: { position: 1, source: 'Supprimer le Sénat, assemblée unique dans la 6e République' },
      glucksmann: { position: 0, source: 'Réformer le Sénat, pas le supprimer' },
      attal: { position: -1, source: 'Garder le bicamérisme' },
      philippe: { position: -1, source: 'Garder le Sénat, réformer les modes de désignation' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
  {
    id: 'justice_independance',
    theme: 'institutions',
    texte: 'Le parquet devrait être indépendant du pouvoir exécutif.',
    info: 'peinesPlanchers',
    positions: {
      melenchon: { position: 1, source: 'Protection des magistrats, parquet indépendant' },
      glucksmann: { position: 1, source: 'Indépendance du parquet, statut des magistrats' },
      attal: { position: 0, source: 'Réformes en cours, pas de rupture statutaire' },
      philippe: { position: 0, source: 'Renforcer la formation et l\'indépendance, sans révolution' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
  {
    id: 'immigration_travail',
    theme: 'immigration',
    texte: 'L\'immigration doit être strictement encadrée, les titres de séjour liés à des besoins économiques précis.',
    info: 'loiImmigration',
    positions: {
      melenchon: { position: -1, source: 'Titre de séjour de longue durée, régularisation' },
      glucksmann: { position: 0, source: 'Immigration de travail utile, mais droits garantis' },
      attal: { position: 1, source: 'Immigration strictement liée aux besoins du marché du travail' },
      philippe: { position: 1, source: 'Immigration de travail et de talent' },
      lepen: { position: 1, source: 'Réduire l\'immigration économique' }
    },
  },
  {
    id: 'immigration_integration',
    theme: 'immigration',
    texte: 'Il faut investir massivement dans l\'intégration : apprentissage du français, insertion à l\'emploi, accès aux droits.',
    info: 'asile',
    positions: {
      melenchon: { position: 1, source: 'Égalité des droits et intégration renforcée' },
      glucksmann: { position: 1, source: 'Politique d\'intégration volontariste' },
      attal: { position: 0, source: 'Intégration utile, pas de dépense massive' },
      philippe: { position: 0, source: 'Intégration conditionnée au mérite' },
      lepen: { position: 0, source: 'Intégration à la française, sans dépense massive' }
    },
  },
  {
    id: 'immigration_asile',
    theme: 'immigration',
    texte: 'Les personnes en demande d\'asile doivent être mieux accueillies : hébergement, délais réduits, parcours d\'insertion.',
    info: 'asile',
    positions: {
      melenchon: { position: 1, source: 'Meilleur accueil et traitement digne des demandeurs d\'asile' },
      glucksmann: { position: 1, source: 'Accès à l\'hébergement et à l\'emploi des demandeurs d\'asile' },
      attal: { position: 0, source: 'Améliorer l\'accueil, mais éviter les incitations' },
      philippe: { position: 0, source: 'Hébergement conditionné au respect des procédures' },
      lepen: { position: -1, source: 'Réduire les droits des demandeurs d\'asile, éloignement' }
    },
  },
  {
    id: 'immigration_etrangers_justice',
    theme: 'immigration',
    texte: 'Un étranger en situation irrégulière, reconnu coupable d\'un crime, doit être interdit de retour sur le territoire national.',
    info: 'eloignement',
    positions: {
      melenchon: { position: 0, source: 'Traitement au cas par cas, non pas automatique' },
      glucksmann: { position: 0, source: 'Interdiction de retour possible pour les crimes graves' },
      attal: { position: 1, source: 'Interdiction de retour automatique pour les criminels étrangers' },
      philippe: { position: 1, source: 'Peine d\'interdiction du territoire renforcée' },
      lepen: { position: 1, source: 'Interdiction de retour systématique' }
    },
  },
  {
    id: 'immigration_familiale',
    theme: 'immigration',
    texte: 'Le regroupement familial doit être limité et conditionné (ressources, logement, durée de présence).',
    info: 'loiImmigration',
    positions: {
      melenchon: { position: -1, source: 'Regroupement familial facilité, droit fondamental' },
      glucksmann: { position: 0, source: 'Regroupement familial encadré mais respecté' },
      attal: { position: 1, source: 'Regroupement familial strictement conditionné' },
      philippe: { position: 1, source: 'Regroupement familial limité aux seules familles intégrées' },
      lepen: { position: 1, source: 'Réduire le regroupement familial' }
    },
  },
  {
    id: 'justice_mineurs',
    theme: 'securite',
    texte: 'La justice des mineurs doit être plus sévère : abaisser l\'âge de la majorité pénale et renforcer les sanctions.',
    info: 'peinesPlanchers',
    positions: {
      melenchon: { position: -1, source: 'Priorité à l\'éducation, pas à la répression' },
      glucksmann: { position: 0, source: 'Réponse éducative renforcée avant la répression' },
      attal: { position: 1, source: 'Sanctions rapides et réelles pour les mineurs délinquants' },
      philippe: { position: 1, source: 'Responsabilité pénale dès 16 ans, sanctions fermes' },
      lepen: { position: 1, source: 'Tolérance zéro pour les mineurs récidivistes' }
    },
  },
  {
    id: 'video_surveillance',
    theme: 'securite',
    texte: 'Il faut généraliser la vidéosurveillance algorithmique et les drones de police dans l\'espace public.',
    info: 'policeQuotidien',
    positions: {
      melenchon: { position: -1, source: 'Refus de la surveillance généralisée, protection des libertés' },
      glucksmann: { position: 0, source: 'Encadrer strictement l\'usage, pas de généralisation' },
      attal: { position: 1, source: 'Vidéosurveillance et drones, moyens modernes de la police' },
      philippe: { position: 1, source: 'Outils technologiques assumés pour la sécurité' },
      lepen: { position: 1, source: 'Généraliser la vidéosurveillance, drones de police' }
    },
  },
  {
    id: 'securite_routiere',
    theme: 'securite',
    texte: 'Il faut durcir les sanctions contre les violences routières et renforcer massivement les contrôles.',
    info: 'peinesPlanchers',
    positions: {
      melenchon: { position: 0, source: 'Évoqué, sans priorité' },
      glucksmann: { position: 0, source: 'Contrôles renforcés, sanctions justes' },
      attal: { position: 1, source: 'Sanctions plus sévères, retrait de permis rapide' },
      philippe: { position: 1, source: 'Répression routière, contrôles renforcés' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
  {
    id: 'armee_budget',
    theme: 'securite',
    texte: 'Le budget de la défense doit être augmenté, quitte à baisser d\'autres dépenses publiques.',
    info: 'otan',
    positions: {
      melenchon: { position: -1, source: 'Réduire le budget de la défense, financer le social' },
      glucksmann: { position: 1, source: 'Augmenter le budget de la défense, investir dans la souveraineté' },
      attal: { position: 1, source: 'Augmenter le budget militaire, LPM 2025-2030' },
      philippe: { position: 1, source: 'Effort de défense assumé, modernisation des armées' },
      lepen: { position: 1, source: 'Budget de la défense renforcé, priorité nationale' }
    },
  },
  {
    id: 'separatisme',
    theme: 'securite',
    texte: 'Il faut durcir la lutte contre l\'islamisme radical et le séparatisme : dissolution d\'associations, contrôles renforcés.',
    info: 'laicite',
    positions: {
      melenchon: { position: -1, source: 'Refus de la stigmatisation religieuse, protection des libertés' },
      glucksmann: { position: 0, source: 'Lutter contre le radicalisme, sans amalgames' },
      attal: { position: 1, source: 'Lutte contre l\'islamisme radical, loi séparatisme assumée' },
      philippe: { position: 1, source: 'Durcir les outils contre le séparatisme' },
      lepen: { position: 1, source: 'Lutte contre l\'islamisme, dissolution des associations suspectes' }
    },
  },
  {
    id: 'zfe',
    theme: 'ecologie',
    texte: 'Les zones à faibles émissions (ZFE) devraient être supprimées ou fortement assouplies.',
    info: 'precariteEnergetique',
    positions: {
      melenchon: { position: 0, source: 'Réaménager les ZFE avec des alternatives gratuites' },
      glucksmann: { position: -1, source: 'Garder les ZFE pour la santé publique' },
      attal: { position: 0, source: 'Assouplir les ZFE, sociaux et territoriaux' },
      philippe: { position: 0, source: 'Assouplir les ZFE, souplesse locale' },
      lepen: { position: 1, source: 'Supprimer les ZFE, liberté des automobilistes' }
    },
  },
  {
    id: 'chasse',
    theme: 'ecologie',
    texte: 'La chasse doit être davantage encadrée : jours sans chasse, interdiction de certaines pratiques (chasse à courre).',
    info: 'ecophyto',
    positions: {
      melenchon: { position: 1, source: 'Encadrer strictement la chasse, jours sans chasse' },
      glucksmann: { position: 0, source: 'Encadrer la chasse, sans interdire' },
      attal: { position: 0, source: 'Évoqué, sans priorité' },
      philippe: { position: 0, source: 'Évoqué, sans priorité' },
      lepen: { position: -1, source: 'Défense de la chasse traditionnelle' }
    },
  },
  {
    id: 'eau',
    theme: 'ecologie',
    texte: 'L\'eau doit être protégée comme bien commun : lutte contre les pesticides, renationalisation de la gestion de l\'eau.',
    info: 'ecophyto',
    positions: {
      melenchon: { position: 1, source: 'Eau bien commun, distribution publique' },
      glucksmann: { position: 1, source: 'Protéger l\'eau, réduire les pesticides' },
      attal: { position: 0, source: 'Évoqué, sans priorité' },
      philippe: { position: 0, source: 'Évoqué, sans priorité' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
  {
    id: 'biocides',
    theme: 'ecologie',
    texte: 'Les perturbateurs endocriniens et pesticides dangereux doivent être interdits d\'importation et de production.',
    info: 'ecophyto',
    positions: {
      melenchon: { position: 1, source: 'Interdire les pesticides dangereux' },
      glucksmann: { position: 1, source: 'Interdire les perturbateurs endocriniens' },
      attal: { position: 0, source: 'Encadrer sans interdire, respecter la PAC' },
      philippe: { position: 0, source: 'Évoqué, sans priorité' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
  {
    id: 'norme_ecologique',
    theme: 'ecologie',
    texte: 'Les normes environnementales européennes et françaises doivent être assouplies pour soutenir l\'industrie et l\'agriculture.',
    info: 'ecophyto',
    positions: {
      melenchon: { position: -1, source: 'Refus de la dérégulation environnementale' },
      glucksmann: { position: -1, source: 'Refus de l\'assouplissement des normes écologiques' },
      attal: { position: 0, source: 'Simplifier certaines normes, sans régression' },
      philippe: { position: 1, source: 'Simplifier les normes pour soutenir l\'industrie' },
      lepen: { position: 1, source: 'Assouplir les normes, soutenir les agriculteurs' }
    },
  },
  {
    id: 'ecole_inclusive',
    theme: 'education',
    texte: 'L\'école inclusive doit être renforcée : plus d\'AESH, formation des enseignants, adaptation des établissements.',
    info: 'educationPrioritaire',
    positions: {
      melenchon: { position: 1, source: 'École inclusive, moyens supplémentaires' },
      glucksmann: { position: 1, source: 'Renforcer l\'école inclusive' },
      attal: { position: 0, source: 'Améliorer la situation actuelle, sans révolution' },
      philippe: { position: 0, source: 'Évoqué, sans priorité' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
  {
    id: 'universites',
    theme: 'education',
    texte: 'L\'université doit être mieux financée : plus de places, meilleure orientation, conditions d\'études dignes.',
    info: 'parcoursup',
    positions: {
      melenchon: { position: 1, source: 'Université publiée, gratuité et moyens' },
      glucksmann: { position: 1, source: 'Investir dans l\'université, plus de places' },
      attal: { position: 0, source: 'Réforme de l\'orientation, sans moyens massifs' },
      philippe: { position: 0, source: 'Sélectivité assumée, pas de moyens massifs' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
  {
    id: 'ecole_privee',
    theme: 'education',
    texte: 'Le financement public de l\'école privée sous contrat doit être réduit ou supprimé au profit de l\'école publique.',
    info: 'ecoleElementaire',
    positions: {
      melenchon: { position: 1, source: 'Réduire le financement du privé, priorité au public' },
      glucksmann: { position: 0, source: 'Réformer les contrats, sans suppression' },
      attal: { position: -1, source: 'Garder le financement actuel du privé sous contrat' },
      philippe: { position: -1, source: 'Garder le système actuel, liberté de choix' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
  {
    id: 'devoirs_faits',
    theme: 'education',
    texte: 'Il faut un vrai service public de l\'aide aux devoirs et à la scolarité pour tous les élèves, en dehors de la classe.',
    info: 'educationPrioritaire',
    positions: {
      melenchon: { position: 1, source: 'Service public de la scolarité, aide aux devoirs' },
      glucksmann: { position: 1, source: 'Aide aux devoirs pour tous' },
      attal: { position: 0, source: 'Étendre les dispositifs existants' },
      philippe: { position: 0, source: 'Évoqué, sans priorité' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
  {
    id: 'notation',
    theme: 'education',
    texte: 'L\'évaluation par compétences devrait être développée à l\'école, au détriment de la note chiffrée.',
    info: 'ecoleElementaire',
    positions: {
      melenchon: { position: 1, source: 'Repenser l\'évaluation, moins de notes' },
      glucksmann: { position: 1, source: 'Évaluation par compétences' },
      attal: { position: 0, source: 'Évoqué, sans priorité' },
      philippe: { position: 0, source: 'Évoqué, sans priorité' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
  {
    id: 'aide_internationale',
    theme: 'europe',
    texte: 'La France doit augmenter son aide publique au développement (0,7 % du RNB) pour lutter contre la pauvreté mondiale.',
    info: 'aideAuDeveloppement',
    positions: {
      melenchon: { position: 1, source: '0,7 % du RNB pour le développement' },
      glucksmann: { position: 1, source: 'Augmenter l\'aide au développement' },
      attal: { position: 0, source: 'Aide stable, mais pas d\'augmentation massive' },
      philippe: { position: 0, source: 'Aide stable, ciblée' },
      lepen: { position: -1, source: 'Réduire l\'aide extérieure, priorité aux Français' }
    },
  },
  {
    id: 'onu',
    theme: 'europe',
    texte: 'La France doit défendre le multilatéralisme et les Nations unies, quitte à renoncer à une partie de sa souveraineté diplomatique.',
    info: 'onu',
    positions: {
      melenchon: { position: 1, source: 'Multilatéralisme, défense de l\'ONU' },
      glucksmann: { position: 1, source: 'Défense du multilatéralisme et de l\'ONU' },
      attal: { position: 1, source: 'Défense du multilatéralisme, mais souveraineté' },
      philippe: { position: 0, source: 'Défense de la souveraineté, multilatéralisme prudence' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
  {
    id: 'israel_palestine',
    theme: 'europe',
    texte: 'La France devrait reconnaître pleinement l\'État de Palestine.',
    info: 'ukraine',
    positions: {
      melenchon: { position: 1, source: 'Reconnaissance de la Palestine' },
      glucksmann: { position: 1, source: 'Reconnaissance de l\'État de Palestine' },
      attal: { position: 0, source: 'Reconnaissance au bon moment, pas d\'unilatéralisme' },
      philippe: { position: 0, source: 'Reconnaissance dans le cadre d\'un accord' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
  {
    id: 'afrique',
    theme: 'europe',
    texte: 'La politique africaine de la France devrait être refondée sur une coopération d\'égal à égal.',
    info: 'aideAuDeveloppement',
    positions: {
      melenchon: { position: 1, source: 'Fin de la Françafric, partenariat d\'égalité' },
      glucksmann: { position: 1, source: 'Repenser la politique africaine, partenariat' },
      attal: { position: 0, source: 'Évoqué, sans priorité' },
      philippe: { position: 0, source: 'Évoqué, sans priorité' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
  {
    id: 'militaire_europeen',
    theme: 'europe',
    texte: 'L\'Europe doit construire une vraie défense commune (armée européenne, industrie de défense intégrée), complémentaire de l\'OTAN.',
    info: 'otan',
    positions: {
      melenchon: { position: 0, source: 'Défense européenne, mais hors OTAN' },
      glucksmann: { position: 1, source: 'Défense commune, Europe-puissance' },
      attal: { position: 1, source: 'Défense européenne, complémentaire de l\'OTAN' },
      philippe: { position: 1, source: 'Défense européenne intégrée, souveraineté industrielle' },
      lepen: { position: -1, source: 'Refus d\'une armée européenne, priorité nationale' }
    },
  },
  {
    id: 'ia_regulation',
    theme: 'numerique',
    texte: 'L\'intelligence artificielle doit être strictement encadrée par la loi : transparence, contrôle humain, interdiction des usages dangereux.',
    info: 'ia',
    positions: {
      melenchon: { position: 1, source: 'Encadrer strictement l\'IA, contrôle public' },
      glucksmann: { position: 1, source: 'Régulation ferme de l\'IA, conformité' },
      attal: { position: 0, source: 'Réguler sans freiner l\'innovation' },
      philippe: { position: 0, source: 'Réguler avec pragmatisme, soutenir l\'innovation' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
  {
    id: 'ia_education',
    theme: 'numerique',
    texte: 'L\'IA doit être intégrée à l\'école : formation des élèves et des enseignants, citoyenneté numérique.',
    info: 'educationPrioritaire',
    positions: {
      melenchon: { position: 1, source: 'Former à l\'IA, éducation numérique' },
      glucksmann: { position: 1, source: 'Éducation au numérique, IA à l\'école' },
      attal: { position: 1, source: 'Former à l\'IA, citoyenneté numérique' },
      philippe: { position: 1, source: 'Former à l\'IA, attractivité des métiers' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
  {
    id: 'reseaux_sociaux_mineurs',
    theme: 'numerique',
    texte: 'Les réseaux sociaux devraient être interdits aux mineurs de moins de 15 ans.',
    info: 'reseauxSociaux',
    positions: {
      melenchon: { position: 1, source: 'Interdiction avant 15 ans, vérification d\'âge' },
      glucksmann: { position: 1, source: 'Interdiction avant 15 ans, vérification d\'âge' },
      attal: { position: 1, source: 'Interdiction avant 15 ans, vérification d\'âge' },
      philippe: { position: 1, source: 'Réguler fortement, vérification d\'âge' },
      lepen: { position: 1, source: 'Interdiction et vérification d\'âge' }
    },
  },
  {
    id: 'cryptographie_etat',
    theme: 'numerique',
    texte: 'Les communications chiffrées des citoyens devraient rester inaccessibles à l\'État.',
    info: 'cryptographie',
    positions: {
      melenchon: { position: 1, source: 'Protéger le chiffrement, refuser les backdoors' },
      glucksmann: { position: 1, source: 'Protéger le chiffrement, refuser les backdoors' },
      attal: { position: 0, source: 'Trouver un équilibre sécurité/liberté' },
      philippe: { position: 0, source: 'Équilibre sécurité/liberté, sans backdoor généralisé' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
  {
    id: 'cloud_souverain',
    theme: 'numerique',
    texte: 'Les données sensibles de l\'État et des citoyens doivent être hébergées en France ou en Europe (cloud souverain).',
    info: 'cloudSouverain',
    positions: {
      melenchon: { position: 1, source: 'Cloud souverain, hébergement public' },
      glucksmann: { position: 1, source: 'Cloud souverain, souveraineté numérique' },
      attal: { position: 1, source: 'Cloud de confiance, souveraineté' },
      philippe: { position: 1, source: 'Cloud souverain, préférence européenne' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
  {
    id: 'rgpd',
    theme: 'numerique',
    texte: 'La protection des données personnelles (RGPD) doit être renforcée : consentement réel, sanction renforcée contre les GAFAM.',
    info: 'rgpd',
    positions: {
      melenchon: { position: 1, source: 'Renforcer la protection des données, sanctionner les GAFAM' },
      glucksmann: { position: 1, source: 'Renforcer le RGPD, sanctionner les GAFAM' },
      attal: { position: 0, source: 'Réguler avec pragmatisme, éviter les excès' },
      philippe: { position: 0, source: 'Réguler, mais éviter la surcharge pour les entreprises' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
  {
    id: 'publicite_numerique',
    theme: 'numerique',
    texte: 'Il faut encadrer strictement la publicité numérique ciblée, voire l\'interdire aux mineurs et pour certains produits.',
    info: 'reseauxSociaux',
    positions: {
      melenchon: { position: 1, source: 'Encadrer strictement la publicité ciblée' },
      glucksmann: { position: 1, source: 'Encadrer la publicité ciblée' },
      attal: { position: 0, source: 'Évoqué, sans priorité' },
      philippe: { position: 0, source: 'Évoqué, sans priorité' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
  {
    id: 'numerique_services_publics',
    theme: 'numerique',
    texte: 'Tous les services publics doivent être accessibles en ligne, avec des guichets physiques maintenus pour ceux qui ne peuvent pas utiliser le numérique.',
    info: 'rgpd',
    positions: {
      melenchon: { position: 1, source: 'Service public numérique et humain' },
      glucksmann: { position: 1, source: 'Accessibilité numérique et humaine' },
      attal: { position: 1, source: 'Numériser les services publics, mais avec guichets' },
      philippe: { position: 1, source: 'Numériser, mais avec des alternatives physiques' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
  {
    id: 'gafa_impot',
    theme: 'numerique',
    texte: 'Les géants du numérique (GAFAM) doivent être imposés en France sur leurs revenus générés localement, même sans implantation physique.',
    info: 'impotsRevenu',
    positions: {
      melenchon: { position: 1, source: 'Taxer les GAFAM à hauteur de leurs revenus' },
      glucksmann: { position: 1, source: 'Taxer les GAFAM, justice fiscale' },
      attal: { position: 0, source: 'Taxation au niveau européen, pas unilatérale' },
      philippe: { position: 0, source: 'Taxation européenne, éviter les représailles' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
  {
    id: 'cyberdefense',
    theme: 'numerique',
    texte: 'La cybersécurité doit être une priorité nationale : investissement massif, formation, coordination européenne.',
    info: 'cyber',
    positions: {
      melenchon: { position: 1, source: 'Investir dans la cyberdéfense, souveraineté numérique' },
      glucksmann: { position: 1, source: 'Cybersécurité prioritaire, coordination européenne' },
      attal: { position: 1, source: 'Cyberdéfense, plan national' },
      philippe: { position: 1, source: 'Cyberdéfense, effort national' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
  {
    id: 'laicite_ecole',
    theme: 'religion',
    texte: 'De nouvelles règles devraient renforcer l\'application de la laïcité à l\'école (tenues, accommodements).',
    info: 'laicite',
    positions: {
      melenchon: { position: 0, source: 'Laïcité républicaine, mais pas de stigmatisation' },
      glucksmann: { position: 0, source: 'Laïcité républicaine, sans cibler une religion' },
      attal: { position: 1, source: 'Appliquer strictement la laïcité, nouvelles règles' },
      philippe: { position: 1, source: 'Laïcité stricte, pas d\'accommodements' },
      lepen: { position: 1, source: 'Laïcité stricte, nouveaux outils' }
    },
  },
  {
    id: 'financement_cultes',
    theme: 'religion',
    texte: 'L\'État ne doit financer aucun culte, directement ou indirectement (y compris la maintenance des édifices religieux).',
    info: 'religion1905',
    positions: {
      melenchon: { position: 1, source: 'Laïcité stricte, pas de financement public des cultes' },
      glucksmann: { position: 0, source: 'Séparation stricte, mais entretien du patrimoine' },
      attal: { position: 0, source: 'Évoqué, sans priorité' },
      philippe: { position: 0, source: 'Évoqué, sans priorité' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
  {
    id: 'religion_etranger',
    theme: 'religion',
    texte: 'Un culte dont les pratiques contreviennent au principe de laïcité devrait être interdit ou strictement encadré.',
    info: 'religion1905',
    positions: {
      melenchon: { position: -1, source: 'Refus de cibler les religions, liberté de culte protégée' },
      glucksmann: { position: 0, source: 'Encadrer sans stigmatiser' },
      attal: { position: 1, source: 'Interdire les ingérences étrangères dans les cultes' },
      philippe: { position: 1, source: 'Lutter contre l\'ingérence étrangère' },
      lepen: { position: 1, source: 'Interdire les cultes financés par l\'étranger' }
    },
  },
  {
    id: 'fetes_religieuses',
    theme: 'religion',
    texte: 'Le calendrier républicain doit rester le seul cadre : pas de jours fériés religieux supplémentaires.',
    info: 'laicite',
    positions: {
      melenchon: { position: 0, source: 'Évoqué, sans priorité' },
      glucksmann: { position: 0, source: 'Évoqué, sans priorité' },
      attal: { position: 0, source: 'Évoqué, sans priorité' },
      philippe: { position: 0, source: 'Évoqué, sans priorité' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
  {
    id: 'conscience_sante',
    theme: 'religion',
    texte: 'Un professionnel de santé ne devrait pas pouvoir refuser d\'accomplir un soin en raison de ses convictions religieuses personnelles.',
    info: 'cultes',
    positions: {
      melenchon: { position: 1, source: 'Refus de soins religieux interdit' },
      glucksmann: { position: 1, source: 'Continuité des soins, pas de clause de conscience religieuse' },
      attal: { position: 1, source: 'Refus de soins religieux interdit' },
      philippe: { position: 1, source: 'Continuité des soins, refus encadré' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
  {
    id: 'religion_emploi',
    theme: 'religion',
    texte: 'Les convictions religieuses ne doivent jamais justifier une exception au contrat de travail dans le service public.',
    info: 'laicite',
    positions: {
      melenchon: { position: 1, source: 'Neutralité stricte du service public' },
      glucksmann: { position: 1, source: 'Neutralité du service public' },
      attal: { position: 1, source: 'Neutralité stricte, pas d\'accommodements' },
      philippe: { position: 1, source: 'Neutralité du service public' },
      lepen: { position: 1, source: 'Neutralité stricte, pas d\'arrangements' }
    },
  },
  {
    id: 'euthanasie_conscience',
    theme: 'religion',
    texte: 'Les convictions religieuses ne devraient pas permettre de s\'opposer à l\'application des lois (fin de vie, PMA...).',
    info: 'cultes',
    positions: {
      melenchon: { position: 1, source: 'La loi prime sur les convictions religieuses' },
      glucksmann: { position: 1, source: 'La loi prime, pas d\'obstruction religieuse' },
      attal: { position: 0, source: 'La loi doit s\'appliquer, mais respecter les objections' },
      philippe: { position: 0, source: 'La loi doit s\'appliquer, mais respecter les objections' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
  {
    id: 'islam_laique',
    theme: 'religion',
    texte: 'Un islam de France doit être encouragé et encadré par la loi : formation des imams, financement contrôlé, lutte contre les dérives.',
    info: 'cultes',
    positions: {
      melenchon: { position: -1, source: 'Refus de traiter l\'islam comme un cas à part' },
      glucksmann: { position: 0, source: 'Encadrer sans cibler une religion' },
      attal: { position: 1, source: 'Islam de France, formation des imams' },
      philippe: { position: 1, source: 'Islam de France, encadrement' },
      lepen: { position: 1, source: 'Islam de France, interdiction du financement étranger' }
    },
  },
  {
    id: 'proselytisme_ecole',
    theme: 'religion',
    texte: 'Le prosélytisme religieux doit être strictement interdit dans les écoles publiques, avec sanctions disciplinaires.',
    info: 'laicite',
    positions: {
      melenchon: { position: 1, source: 'Interdire le prosélytisme à l\'école' },
      glucksmann: { position: 1, source: 'Interdire le prosélytisme à l\'école' },
      attal: { position: 1, source: 'Interdire le prosélytisme, sanctions disciplinaires' },
      philippe: { position: 1, source: 'Interdire le prosélytisme' },
      lepen: { position: 1, source: 'Interdire le prosélytisme, sanctions' }
    },
  },
  {
    id: 'liberte_culte',
    theme: 'religion',
    texte: 'La liberté de croire et de pratiquer doit être pleinement garantie, y compris pour les minorités religieuses.',
    info: 'religion1905',
    positions: {
      melenchon: { position: 1, source: 'Liberté de culte garantie, protection des minorités' },
      glucksmann: { position: 1, source: 'Liberté religieuse garantie' },
      attal: { position: 0, source: 'Liberté garantie, dans le cadre de la loi' },
      philippe: { position: 0, source: 'Liberté garantie, dans le cadre de la loi' },
      lepen: { position: 0, source: 'Évoqué, sans priorité' }
    },
  },
]

export const RESULTATS_LEGEND = {
  melenchon: 'La rupture écologique et sociale : 6e République, retraite à 60 ans, SMIC 1 600 €, sortie du nucléaire.',
  glucksmann: 'La gauche social-démocrate et pro-européenne : salaires, Europe-puissance, révolution écologique.',
  attal: 'Le centre réformiste : école de l\'exigence, travail récompensé, États-Unis d\'Europe, désendettement.',
  philippe: 'Le centre droit de l\'ordre : sérieux budgétaire, fermeté régalienne, sortie des 35h, retraite à 65 ans.',
  lepen: 'La droite nationale : priorité nationale, fermeté migratoire et régalienne, pouvoir d\'achat par les prix.',
}
