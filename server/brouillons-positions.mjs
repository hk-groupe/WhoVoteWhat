import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

export const FICHIER_BROUILLONS = 'positions-quiz-a-verifier.json'

const vide = () => ({ genereLe: null, moteur: null, brouillons: [] })

export async function lireBrouillons(dossierDonnees) {
  try {
    const donnees = JSON.parse(await readFile(path.join(dossierDonnees, FICHIER_BROUILLONS), 'utf8'))
    if (!Array.isArray(donnees.brouillons)) throw new Error('Format des brouillons invalide')
    return donnees
  } catch (erreur) {
    if (erreur.code === 'ENOENT') return vide()
    throw erreur
  }
}

export async function ecrireBrouillons(dossierDonnees, donnees) {
  await mkdir(dossierDonnees, { recursive: true })
  const contenu = {
    genereLe: donnees.genereLe ?? null,
    moteur: donnees.moteur ?? null,
    brouillons: Array.isArray(donnees.brouillons) ? donnees.brouillons : [],
  }
  await writeFile(path.join(dossierDonnees, FICHIER_BROUILLONS), JSON.stringify(contenu, null, 2))
  return contenu
}

export function appliquerDecisionBrouillon(contenu, brouillon, { decision, position, verificateur, date }) {
  if (decision === 'rejeter') return { contenu, question: null }
  if (decision !== 'accepter') throw new Error('Décision invalide')
  const positionValidee = Number(position)
  if (![ -1, 0, 1 ].includes(positionValidee)) throw new Error('Position invalide')
  if (!(contenu.candidats ?? []).some((c) => c.id === brouillon.candidatId)) {
    throw new Error('Candidat introuvable')
  }
  let questionTrouvee = null
  const questions = (contenu.questions ?? []).map((question) => {
    if (question.id !== brouillon.questionId) return question
    questionTrouvee = {
      ...question,
      positions: {
        ...(question.positions ?? {}),
        [brouillon.candidatId]: {
          position: positionValidee,
          source: brouillon.citation,
          url: brouillon.url,
          sourceProgramme: brouillon.sourceProgramme,
          verification: {
            par: verificateur,
            date,
            brouillonId: brouillon.id,
            moteur: brouillon.moteur,
            similarite: brouillon.similarite,
            sourceSecours: Boolean(brouillon.sourceSecours),
            avertissementSource: brouillon.avertissementSource ?? null,
          },
        },
      },
    }
    return questionTrouvee
  })
  if (!questionTrouvee) throw new Error('Question introuvable')
  return { contenu: { ...contenu, questions }, question: questionTrouvee }
}
