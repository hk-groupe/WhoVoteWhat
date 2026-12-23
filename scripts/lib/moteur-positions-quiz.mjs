import { createHash } from 'node:crypto'
import { nettoyerExtrait, normaliserTexte } from './texte-officiel.mjs'

export const SEUIL_BROUILLON = 0.2
export const MOTEUR_POSITIONS = 'similarite-lexicale-v1'

const MOTS_VIDES = new Set(`
  a au aux avec ce ces cet cette dans de des du elle en et eux il ils je la le les leur leurs lui ma mais me même mes moi mon ne nos notre nous on ou où par pas pour qu que qui sa se ses son sur ta te tes toi ton un une vos votre vous y
  être etre avons avoir fait faire faut peut peuvent plus moins très tres aussi comme lors quand comment pourquoi dont après apres avant contre entre sans sous vers chez
  devrait devraient doivent doit pourra serait seraient est sont était etaient sera seront
`.trim().split(/\s+/).map(normaliserTexte))

const ANTAGONISTES = [
  ['baiss', 'augment'],
  ['reduc', 'augment'],
  ['diminu', 'augment'],
  ['abrog', 'maintien'],
  ['supprim', 'creer'],
  ['general', 'limit'],
  ['elarg', 'restreint'],
  ['facil', 'compliqu'],
  ['renforc', 'affaibl'],
]

function raciniser(mot) {
  if (mot.endsWith('aux') && mot.length > 4) return `${mot.slice(0, -3)}ail`
  if (mot.length > 4 && /(?:es|s|x)$/.test(mot)) return mot.replace(/(?:es|s|x)$/, '')
  return mot
}

export function tokensSignificatifs(texte) {
  return new Set(normaliserTexte(texte)
    .split(' ')
    .filter((mot) => mot && (!MOTS_VIDES.has(mot) && (mot.length > 2 || /^\d+$/.test(mot))))
    .map(raciniser))
}

function nombres(texte) {
  const compact = String(texte ?? '').replace(/(?<=\d)[\s\u00a0\u202f](?=\d{3}(?:\D|$))/g, '')
  return new Set((compact.match(/\d+(?:[.,]\d+)?/g) ?? []).map((nombre) => nombre.replace(',', '.')))
}

function nombresCompatibles(question, segment) {
  const nombresQuestion = nombres(question)
  const nombresSegment = nombres(segment)
  if (nombresQuestion.size === 0 || nombresSegment.size === 0) return true
  if ([...nombresQuestion].some((nombre) => nombresSegment.has(nombre))) return true
  const texte = normaliserTexte(question)
  const questionsNumeriques = [...nombresQuestion].map(Number)
  const segmentsNumeriques = [...nombresSegment].map(Number)
  const minimum = /\b(au moins|minimum|au dessus|et au dela|plus de)\b/.test(texte)
  const maximum = /\b(au plus|maximum|moins de|jusqu a)\b/.test(texte)
  if (minimum && questionsNumeriques.every((q) => segmentsNumeriques.some((s) => s >= q))) return true
  if (maximum && questionsNumeriques.every((q) => segmentsNumeriques.some((s) => s <= q))) return true
  return false
}

export function calculerSimilarite(question, segment) {
  const texteQuestion = typeof question === 'string'
    ? question
    : `${question.texte} ${String(question.id ?? '').replaceAll('_', ' ')}`
  const texteSegment = typeof segment === 'string' ? segment : segment.texte
  const motsQuestion = tokensSignificatifs(texteQuestion)
  const motsSegment = tokensSignificatifs(texteSegment)
  const communs = new Set([...motsQuestion].filter((mot) => motsSegment.has(mot)))
  const nombresCommuns = [...nombres(texteQuestion)].filter((nombre) => nombres(texteSegment).has(nombre))
  if (communs.size < 2 && nombresCommuns.length === 0) return { score: 0, motsCommuns: [...communs] }
  const couverture = communs.size / Math.max(1, motsQuestion.size)
  const precision = communs.size / Math.max(1, motsSegment.size)
  const cosinus = communs.size / Math.sqrt(Math.max(1, motsQuestion.size * motsSegment.size))
  const score = Math.min(1, 0.55 * couverture + 0.25 * cosinus + 0.2 * precision)
  return { score: Number(score.toFixed(3)), motsCommuns: [...communs] }
}

function contientNegation(texte) {
  return /\b(ne|pas|jamais|aucun|aucune|sans|abrog\w*|supprim\w*|interdi\w*|refus\w*|refuser|s opposer|opposition)\b/.test(normaliserTexte(texte))
}

function contientNuance(texte) {
  return /\b(progressivement|concertation|evaluer|etudier|explorer|pourrait|pourrais|selon les|a definir|nuance|nuances|conditionnel|conditions)\b/.test(normaliserTexte(texte))
}

function antonymesOpposes(question, segment) {
  const q = normaliserTexte(question)
  const s = normaliserTexte(segment)
  return ANTAGONISTES.some(([a, b]) => (q.includes(a) && s.includes(b)) || (q.includes(b) && s.includes(a)))
}

export function devinerPosition(question, segment, similarite = 1) {
  const texteQuestion = typeof question === 'string' ? question : question.texte
  const texteSegment = typeof segment === 'string' ? segment : segment.texte
  if (contientNuance(texteSegment)) return 0
  if (!nombresCompatibles(texteQuestion, texteSegment)) return -1
  if (contientNegation(texteQuestion) !== contientNegation(texteSegment)) return -1
  if (antonymesOpposes(texteQuestion, texteSegment)) return -1
  return similarite >= 0.34 ? 1 : 0
}

export function genererBrouillonsPositions({ candidats, questions, segmentsParCandidat, maintenant }) {
  const brouillons = []
  for (const candidat of candidats) {
    const segments = (segmentsParCandidat[candidat.id] ?? [])
      .map((segment) => ({ ...segment, texte: nettoyerExtrait(segment.texte, 700) }))
      .filter((segment) => segment.texte.length >= 30 && segment.url)
    for (const question of questions) {
      let meilleur = null
      for (const segment of segments) {
        const similarite = calculerSimilarite(question, segment)
        if (!meilleur || similarite.score > meilleur.similarite.score) {
          meilleur = { segment, similarite }
        }
      }
      if (!meilleur || meilleur.similarite.score < SEUIL_BROUILLON) continue
      const positionProposee = devinerPosition(question, meilleur.segment, meilleur.similarite.score)
      const positionActuelle = question.positions?.[candidat.id]?.position ?? null
      const citation = nettoyerExtrait(meilleur.segment.texte, 500)
      const url = meilleur.segment.url || candidat.programme
      const id = createHash('sha256').update(`${candidat.id}|${question.id}|${url}|${citation}`).digest('hex').slice(0, 20)
      brouillons.push({
        id,
        statut: 'a_verifier',
        candidatId: candidat.id,
        candidatNom: candidat.nom,
        questionId: question.id,
        question: question.texte,
        theme: question.theme,
        positionActuelle,
        positionProposee,
        changePropose: positionActuelle !== positionProposee,
        similarite: meilleur.similarite.score,
        motsCommuns: meilleur.similarite.motsCommuns,
        citation,
        url,
        sourceProgramme: candidat.programme,
        sourceSecours: Boolean(meilleur.segment.secours),
        avertissementSource: meilleur.segment.avertissement ?? null,
        extraitLe: maintenant,
        moteur: MOTEUR_POSITIONS,
      })
    }
  }
  return brouillons.sort((a, b) => b.similarite - a.similarite || a.candidatNom.localeCompare(b.candidatNom))
}
