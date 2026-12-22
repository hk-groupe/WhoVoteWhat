import test from 'node:test'
import assert from 'node:assert/strict'
import {
  estCandidatAffichable,
  filtrerDonneesPubliques,
  filtrerPropositionsProgrammes,
} from '../src/candidatsVisibles.mjs'
import { CANDIDATS, QUESTIONS } from '../src/data/programmes.mjs'
import { fusionnerPositions } from '../src/data/positions-complements.mjs'

const candidatEligible = {
  id: 'eligible',
  nom: 'Candidat éligible',
  statut: 'officiel',
  programmeDisponible: true,
  programme: 'https://example.fr/programme',
}

test('seule une candidature officielle avec un programme disponible et une URL est affichable', () => {
  assert.equal(estCandidatAffichable(candidatEligible), true)
  assert.equal(estCandidatAffichable({ ...candidatEligible, statut: 'declare' }), false)
  assert.equal(estCandidatAffichable({ ...candidatEligible, programmeDisponible: false }), false)
  assert.equal(estCandidatAffichable({ ...candidatEligible, programmeDisponible: undefined }), false)
  assert.equal(estCandidatAffichable({ ...candidatEligible, programme: '' }), false)
  assert.equal(estCandidatAffichable({ ...candidatEligible, programme: '   ' }), false)
  assert.equal(estCandidatAffichable(undefined), false)
})

test('les données publiques excluent les candidats, positions de repli et questions orphelines', () => {
  const donnees = {
    candidats: [
      candidatEligible,
      { ...candidatEligible, id: 'declare', statut: 'declare' },
      { ...candidatEligible, id: 'sans-programme', programmeDisponible: false },
    ],
    legendes: { eligible: 'Éligible', declare: 'Déclaré', 'sans-programme': 'Sans programme' },
    sourcesBase: { eligible: { url: 'https://example.fr/ancien', label: 'Ancien programme' } },
    questions: [
      {
        id: 'q1',
        positions: {
          eligible: { position: 1, source: 'Proposition du programme 2027' },
          declare: { position: -1, source: 'Proposition déclarée' },
        },
      },
      {
        id: 'q2',
        positions: {
          eligible: { position: 1, base: 'ancien_programme', source: 'Ancienne proposition' },
          declare: { position: 1, source: 'Proposition déclarée' },
        },
      },
      {
        id: 'q3',
        positions: {
          'sans-programme': { position: 0, source: 'Position sans programme' },
        },
      },
    ],
  }

  const resultat = filtrerDonneesPubliques(donnees)

  assert.deepEqual(resultat.candidats.map((c) => c.id), ['eligible'])
  assert.deepEqual(Object.keys(resultat.legendes), ['eligible'])
  assert.deepEqual(resultat.sourcesBase, {})
  assert.deepEqual(resultat.questions.map((q) => q.id), ['q1'])
  assert.deepEqual(Object.keys(resultat.questions[0].positions), ['eligible'])
  assert.deepEqual(Object.keys(donnees.questions[0].positions), ['eligible', 'declare'])
})

test('les propositions du comparateur proviennent uniquement des candidats affichés', () => {
  const propositions = {
    eligible: [{ texte: 'Proposition éligible' }],
    declare: [{ texte: 'Proposition déclarée' }],
    vide: [],
  }

  const resultat = filtrerPropositionsProgrammes(propositions, [
    candidatEligible,
    { ...candidatEligible, id: 'declare', statut: 'declare' },
    { ...candidatEligible, id: 'vide' },
  ])

  assert.deepEqual(Object.keys(resultat), ['eligible'])
  assert.equal(resultat.eligible[0].texte, 'Proposition éligible')
})

test('un dossier éligible conserve ses questions avec uniquement ses positions du programme 2027', () => {
  const candidat = { ...CANDIDATS[0], statut: 'officiel', programmeDisponible: true }
  const questions = fusionnerPositions(JSON.parse(JSON.stringify(QUESTIONS)))
  const resultat = filtrerDonneesPubliques({ candidats: [candidat], questions })

  assert.equal(resultat.candidats.length, 1)
  assert.ok(resultat.questions.length > 0)
  for (const question of resultat.questions) {
    assert.deepEqual(Object.keys(question.positions), [candidat.id])
    assert.equal(question.positions[candidat.id].base, undefined)
  }
})
