import { writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { CANDIDATS, QUESTIONS } from '../src/data/programmes.mjs'
import { PROPOSITIONS_PROGRAMMES } from '../src/data/propositions-programmes.mjs'
import { ecrireBrouillons } from '../server/brouillons-positions.mjs'
import { genererBrouillonsPositions, MOTEUR_POSITIONS, tokensSignificatifs } from './lib/moteur-positions-quiz.mjs'
import { htmlVersTexte } from './lib/texte-officiel.mjs'
import { extraireLePen } from './lib/lepen.mjs'

const UA = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36' }

function segmentsHtml(html, url, metadonnees = {}) {
  return htmlVersTexte(html)
    .split(/\n+|(?<=[.!?])\s+/)
    .map((texte) => texte.replace(/\s+/g, ' ').trim())
    .filter((texte) => texte.length >= 40 && texte.length <= 700)
    .filter((texte) => tokensSignificatifs(texte).size >= 4)
    .filter((texte) => !/cookie|javascript|aller au contenu|mentions legales|politique de confidentialite|newsletter|partager|facebook|twitter|copyright/i.test(texte))
    .map((texte) => ({ texte, url, ...metadonnees }))
}

async function pageSegments(url, fetchImpl, metadonnees = {}) {
  const reponse = await fetchImpl(url, { redirect: 'follow', signal: AbortSignal.timeout(30000), headers: UA })
  if (!reponse.ok) throw new Error(`HTTP ${reponse.status} sur ${url}`)
  const html = await reponse.text()
  const segments = segmentsHtml(html, url, metadonnees)
  if (segments.length === 0) throw new Error(`Aucun extrait exploitable sur ${url}`)
  return segments
}

async function segmentsCandidat(candidat, fetchImpl) {
  let avertissementDedie = null
  if (candidat.id === 'lepen') {
    try {
      return { type: 'extracteur-lepen', segments: await extraireLePen({ fetchImpl }) }
    } catch (erreur) {
      avertissementDedie = `Extracteur Le Pen : ${erreur.message}`
    }
  }
  const propositions = PROPOSITIONS_PROGRAMMES[candidat.id] ?? []
  if (propositions.length > 0) {
    return {
      type: 'propositions-extraites',
      avertissement: avertissementDedie ?? undefined,
      segments: propositions.map((proposition) => ({ texte: proposition.texte, url: proposition.url || candidat.programme })),
    }
  }
  let erreurProgramme
  try {
    const resultat = { type: 'page-programme', segments: await pageSegments(candidat.programme, fetchImpl) }
    if (avertissementDedie) resultat.avertissement = avertissementDedie
    return resultat
  } catch (erreur) {
    erreurProgramme = avertissementDedie ? new Error(`${avertissementDedie} ; ${erreur.message}`) : erreur
  }
  if (candidat.site && candidat.site !== candidat.programme) {
    try {
      const avertissement = `Programme principal inaccessible (${erreurProgramme.message})`
      return {
        type: 'site-officiel-secours',
        avertissement,
        segments: await pageSegments(candidat.site, fetchImpl, { secours: true, avertissement }),
      }
    } catch (erreurSite) {
      throw new Error(`${erreurProgramme.message} ; site officiel : ${erreurSite.message}`)
    }
  }
  throw erreurProgramme
}

export async function genererBrouillonsPositionsQuiz(options = {}) {
  const racine = options.racine ?? path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
  const dossierDonnees = options.dossierDonnees ?? process.env.DOSSIER_DONNEES ?? path.join(racine, 'server/data')
  const fetchImpl = options.fetchImpl ?? fetch
  const maintenant = options.maintenant ?? new Date().toISOString()
  const idsAutorises = (options.candidatIds ?? process.env.CANDIDATS_POSITIONS?.split(','))?.filter(Boolean)
  const candidats = CANDIDATS.filter((c) => !idsAutorises?.length || idsAutorises.includes(c.id))
  const segmentsParCandidat = {}
  const sources = {}
  const erreurs = []

  for (const candidat of candidats) {
    try {
      const resultat = await segmentsCandidat(candidat, fetchImpl)
      segmentsParCandidat[candidat.id] = resultat.segments
      sources[candidat.id] = { type: resultat.type, segments: resultat.segments.length, secours: resultat.type === 'site-officiel-secours' }
      if (resultat.avertissement) erreurs.push({ candidatId: candidat.id, message: resultat.avertissement, secours: true })
    } catch (erreur) {
      erreurs.push({ candidatId: candidat.id, message: erreur.message })
      sources[candidat.id] = { type: 'erreur', segments: 0 }
    }
  }

  const brouillons = genererBrouillonsPositions({
    candidats,
    questions: QUESTIONS,
    segmentsParCandidat,
    maintenant,
  })
  await ecrireBrouillons(dossierDonnees, { genereLe: maintenant, moteur: MOTEUR_POSITIONS, brouillons })
  const nbErreurs = Object.values(sources).filter((source) => source.type === 'erreur').length
  const rapport = {
    date: maintenant,
    statut: nbErreurs === candidats.length ? 'erreur' : (erreurs.length > 0 ? 'partiel' : 'ok'),
    moteur: MOTEUR_POSITIONS,
    nbBrouillons: brouillons.length,
    nbChangementsProposes: brouillons.filter((b) => b.changePropose).length,
    parCandidat: Object.fromEntries(candidats.map((c) => [c.id, brouillons.filter((b) => b.candidatId === c.id).length])),
    sources,
    erreurs,
    fichier: path.join(dossierDonnees, 'positions-quiz-a-verifier.json'),
    positionsValideesModifiees: false,
  }
  await mkdir(dossierDonnees, { recursive: true })
  await writeFile(path.join(dossierDonnees, 'rapport-positions-quiz.json'), JSON.stringify(rapport, null, 2))
  return rapport
}

const estDirect = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href
if (estDirect) {
  const rapport = await genererBrouillonsPositionsQuiz()
  console.log(JSON.stringify(rapport, null, 2))
  process.exitCode = rapport.statut === 'ok' ? 0 : 1
}
