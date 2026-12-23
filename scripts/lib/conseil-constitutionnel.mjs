import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { CANDIDATS } from '../../src/data/programmes.mjs'
import { htmlVersTexte, nettoyerExtrait, normaliserTexte } from './texte-officiel.mjs'

export const URL_ACTUALITES_CONSEIL = 'https://www.conseil-constitutionnel.fr/actualites'
export const URL_DECISIONS_CONSEIL = 'https://www.conseil-constitutionnel.fr/decisions'

const UA = { 'user-agent': 'Mozilla/5.0 (compatible; WhoVoteWhat/1.0; verification des sources oficiales)' }

function urlOfficielle(url) {
  const objet = new URL(url)
  return objet.protocol === 'https:' && objet.hostname.replace(/^www\./, '') === 'conseil-constitutionnel.fr'
}

export function extraireLiensCandidats(html, urlBase) {
  const liens = new Map()
  for (const correspondance of String(html).matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    try {
      const url = new URL(correspondance[1], urlBase).href
      if (!urlOfficielle(url)) continue
      const label = nettoyerExtrait(correspondance[2], 300)
      const texte = normaliserTexte(`${label} ${url}`)
      const horsSujet = /prix de these|concours|appel a candidature/.test(texte)
      const pertinent = !horsSujet && (texte.includes('candidat') || /2027.*pdr|pdr.*2027/.test(texte))
      if (pertinent) liens.set(url, { url, label })
    } catch {}
  }
  return [...liens.values()]
}

export function extraireNomsCandidats(html) {
  const noms = new Map()
  for (const ligne of htmlVersTexte(html).split('\n')) {
    const correspondance = ligne.match(/^(?:M\.|Mme|Mlle|MR|MME)\s+(.+)$/i)
    if (!correspondance) continue
    const nom = correspondance[1].replace(/[\s,;.]+$/g, '').trim()
    if (!nom || nom.includes(',') || !/^[\p{L}][\p{L}\s'-]*$/u.test(nom)) continue
    const mots = nom.split(/\s+/)
    if (mots.length < 2 || mots.length > 5) continue
    noms.set(normaliserTexte(nom), nom)
  }
  return [...noms.values()]
}

export function analyserListeOfficielle(html, url) {
  if (!urlOfficielle(url)) return { publiee: false, raison: 'Source hors du domaine officiel du Conseil constitutionnel' }
  const texte = htmlVersTexte(html)
  const normalise = normaliserTexte(texte)
  if (!normalise.includes('2027')) return { publiee: false, raison: 'Aucune liste 2027 détectée' }
  if (!/liste (officielle )?(des )?candidats/.test(normalise)) {
    return { publiee: false, raison: 'Aucune liste de candidats détectée' }
  }
  const noms = extraireNomsCandidats(html)
  if (noms.length === 0) return { publiee: false, raison: 'Liste 2027 trouvée, mais aucun nom exploitable' }
  const nomsNormalises = new Set(noms.map(normaliserTexte))
  const candidatsDetectes = CANDIDATS.filter((c) => nomsNormalises.has(normaliserTexte(c.nom))).map((c) => c.id)
  return { publiee: true, url, noms, candidatsDetectes }
}

export function appliquerStatutsOfficiels(contenu, nomsOfficiels, source, date) {
  const noms = new Set(nomsOfficiels.map(normaliserTexte))
  const changements = []
  const idsDetectes = new Set()
  const candidats = (contenu.candidats ?? []).map((candidat) => {
    if (!noms.has(normaliserTexte(candidat.nom))) return candidat
    idsDetectes.add(candidat.id)
    if (candidat.statut === 'officiel' && candidat.statutSource?.url === source.url) return candidat
    changements.push({ id: candidat.id, nom: candidat.nom, ancienStatut: candidat.statut, nouveauStatut: 'officiel' })
    return { ...candidat, statut: 'officiel', statutSource: { url: source.url, date } }
  })
  const nomsContenu = new Set((contenu.candidats ?? []).map((c) => normaliserTexte(c.nom)))
  return {
    contenu: { ...contenu, candidats },
    changements,
    idsDetectes: [...idsDetectes],
    nonDetectes: (contenu.candidats ?? []).filter((c) => !idsDetectes.has(c.id)).map((c) => c.nom),
    nomsSansDossier: nomsOfficiels.filter((nom) => !nomsContenu.has(normaliserTexte(nom))),
  }
}

async function fetchPage(url, fetchImpl) {
  const reponse = await fetchImpl(url, { redirect: 'follow', signal: AbortSignal.timeout(20000), headers: UA })
  if (!reponse.ok) throw new Error(`HTTP ${reponse.status} sur ${url}`)
  return reponse.text()
}

export async function mettreAJourCandidatures(options = {}) {
  const racine = options.racine ?? path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
  const dossierDonnees = options.dossierDonnees ?? process.env.DOSSIER_DONNEES ?? path.join(racine, 'server/data')
  const fetchImpl = options.fetchImpl ?? fetch
  const date = options.maintenant ?? new Date().toISOString()
  const erreurs = []
  const liens = new Map()
  let pagesAnalysees = 0
  let fichierContenu = null
  let contenu = { candidats: CANDIDATS }

  try {
    fichierContenu = JSON.parse(await readFile(path.join(dossierDonnees, 'contenu.json'), 'utf8'))
    contenu = fichierContenu.contenu ?? fichierContenu
  } catch (erreur) {
    if (erreur.code !== 'ENOENT') throw erreur
  }

  const urlDirecte = options.urlListe ?? process.env.URL_LISTE_CANDIDATS_2027
  const urlsInitiales = urlDirecte
    ? [urlDirecte]
    : [0, 1, 2].flatMap((page) => [
        `${URL_ACTUALITES_CONSEIL}?page=${page}`,
        `${URL_DECISIONS_CONSEIL}?page=${page}`,
      ])

  for (const url of urlsInitiales) {
    if (!urlOfficielle(url)) throw new Error(`URL non officielle refusée : ${url}`)
    try {
      const html = await fetchPage(url, fetchImpl)
      pagesAnalysees += 1
      if (urlDirecte) liens.set(url, { url, label: 'Liste 2027 configurée' })
      else for (const lien of extraireLiensCandidats(html, url)) liens.set(lien.url, lien)
    } catch (erreur) {
      erreurs.push(erreur.message)
    }
  }

  let liste = null
  const raisons = []
  for (const lien of [...liens.values()].slice(0, 12)) {
    try {
      const html = await fetchPage(lien.url, fetchImpl)
      pagesAnalysees += 1
      const analyse = analyserListeOfficielle(html, lien.url)
      if (analyse.publiee) {
        liste = analyse
        break
      }
      raisons.push({ url: lien.url, raison: analyse.raison })
    } catch (erreur) {
      erreurs.push(erreur.message)
    }
  }

  let resultat = null
  let contenuMisAJour = false
  if (liste) {
    resultat = appliquerStatutsOfficiels(contenu, liste.noms, { url: liste.url }, date)
    if (fichierContenu && resultat.changements.length > 0) {
      const aEcrire = fichierContenu.contenu ? { ...fichierContenu, contenu: resultat.contenu } : resultat.contenu
      await mkdir(dossierDonnees, { recursive: true })
      await writeFile(path.join(dossierDonnees, 'contenu.json'), JSON.stringify(aEcrire, null, 2))
      contenuMisAJour = true
    }
  }

  const rapport = {
    date,
    statut: liste ? 'ok' : (erreurs.length > 0 ? 'erreur' : 'en_attente'),
    listeUrl: liste?.url ?? null,
    nomsOfficiels: liste?.noms ?? [],
    changements: resultat?.changements ?? [],
    nonDetectes: resultat?.nonDetectes ?? [],
    nomsSansDossier: resultat?.nomsSansDossier ?? [],
    contenuMisAJour,
    pagesAnalysees,
    liensCandidats: [...liens.values()],
    raisons,
    erreurs,
  }
  await mkdir(dossierDonnees, { recursive: true })
  await writeFile(path.join(dossierDonnees, 'rapport-candidatures.json'), JSON.stringify(rapport, null, 2))
  return rapport
}

const estDirect = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href
if (estDirect) {
  const rapport = await mettreAJourCandidatures()
  console.log(JSON.stringify(rapport, null, 2))
  process.exitCode = rapport.statut === 'erreur' ? 1 : 0
}
