import test from 'node:test'
import assert from 'node:assert/strict'
import {
  calculerSimilarite,
  devinerPosition,
  genererBrouillonsPositions,
  SEUIL_BROUILLON,
  tokensSignificatifs,
} from '../scripts/lib/moteur-positions-quiz.mjs'

const candidat = { id: 'test', nom: 'Candidat Test', programme: 'https://example.fr/programme' }
const questionSmic = { id: 'smic', theme: 'economie', texte: 'Le SMIC devrait être porté à au moins 1 600 € net par mois.', positions: { test: { position: 0, source: 'Actuelle' } } }
const segmentSmic = { texte: 'Porter le SMIC à 1 600 € net par mois dès le début du mandat.', url: 'https://example.fr/programme#smic' }

test('la similarité retrouve une mesure proche avec ses nombres et sa source', () => {
  const resultat = calculerSimilarite(questionSmic, segmentSmic)
  assert.ok(resultat.score >= SEUIL_BROUILLON)
  assert.ok(resultat.motsCommuns.includes('smic'))
  const brouillons = genererBrouillonsPositions({
    candidats: [candidat],
    questions: [questionSmic, { id: 'autre', theme: 'ecologie', texte: 'Il faut interdire tous les pesticides et renationaliser les forêts.', positions: {} }],
    segmentsParCandidat: { test: [segmentSmic] },
    maintenant: '2026-12-23T00:00:00.000Z',
  })
  assert.equal(brouillons.length, 1)
  assert.equal(brouillons[0].questionId, 'smic')
  assert.equal(brouillons[0].url, segmentSmic.url)
  assert.equal(brouillons[0].positionActuelle, 0)
  assert.equal(brouillons[0].statut, 'a_verifier')
  assert.equal(questionSmic.positions.test.source, 'Actuelle')
})

test('les nombres contradictoires, négations et nuances orientent le brouillon', () => {
  assert.equal(devinerPosition("L'âge de retraite devrait être relevé à 65 ans.", "Maintenir l'âge de retraite à 60 ans.", 1), -1)
  assert.equal(devinerPosition('Il faut abroger la réforme des retraites de 2023.', 'Maintenir la réforme des retraites de 2023.', 1), -1)
  assert.equal(devinerPosition('Le SMIC devrait être augmenté.', 'Le SMIC pourrait être évalué après concertation.', 1), 0)
  assert.equal(devinerPosition('Le SMIC devrait être porté à 1 600 €.', segmentSmic.texte, 1), 1)
  assert.equal(devinerPosition('Le SMIC devrait être porté à 1 600 €.', 'Porter le SMIC à 1 700 € net par mois.', 1), -1)
  assert.equal(devinerPosition(questionSmic, 'Porter le SMIC à 1 700 € net par mois.', 1), 1)
  assert.equal(devinerPosition('Le SMIC devrait être au plus à 1 600 €.', 'Porter le SMIC à 1 500 € net par mois.', 1), 1)
})

test('une similarité trop faible ne produit aucun brouillon', () => {
  const resultat = calculerSimilarite(questionSmic, { texte: 'Une mesure sans rapport avec la question sur les jardins partagés.', url: 'https://example.fr' })
  assert.equal(resultat.score, 0)
})

test('les mots grammaticaux sont exclus des tokens significatifs', () => {
  assert.equal(tokensSignificatifs('le la les et ou des une au aux').size, 0)
  assert.ok(tokensSignificatifs('le SMIC et les retraites').has('smic'))
})
