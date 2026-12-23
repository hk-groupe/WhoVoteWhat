import test from 'node:test'
import assert from 'node:assert/strict'
import { CANDIDATS, QUESTIONS } from '../src/data/programmes.mjs'

process.env.NODE_ENV = 'test'
process.env.CLE_SECRETE = 'test'

const { harmoniserContenu } = await import('../server/index.mjs')

test('la migration unique nettoie les anciens dossiers sans filtrer les ajouts ultérieurs', () => {
  const questionSource = QUESTIONS[0]
  const contenu = {
    candidats: [
      { id: 'melenchon', nom: 'Nom édité', programme: 'https://example.fr/programme-melenchon', programmeDisponible: true },
      { id: 'retailleau', nom: 'Ancien dossier', programmeDisponible: false },
      { id: 'candidat-custom', nom: 'Candidat personnalisé', programme: 'https://example.fr/programme' },
      { id: 'custom-sans-programme', nom: 'Dossier incomplet' },
    ],
    questions: [
      {
        id: questionSource.id,
        positions: {
          melenchon: { position: 1, source: 'Position éditée' },
          retailleau: { position: -1, source: 'Ancienne position' },
          'candidat-custom': { position: 0, base: 'prise_de_parole', source: 'Ancienne prise de parole' },
        },
      },
      {
        id: 'question-custom',
        positions: {
          retailleau: { position: 1, source: 'Ancienne position' },
          'candidat-custom': { position: 1, source: 'Programme personnalisé' },
          'custom-sans-programme': { position: 1, source: 'Position orpheline' },
        },
      },
    ],
    legendes: {
      retailleau: 'Ancienne légende',
      'candidat-custom': 'Légende personnalisée',
      'custom-sans-programme': 'Légende orpheline',
    },
    themes: {},
    infos: {},
    sourcesBase: { retailleau: { url: 'https://example.fr/ancien', label: 'Ancienne source' } },
  }

  const resultat = harmoniserContenu(contenu)
  const ids = resultat.candidats.map((c) => c.id)

  assert.ok(ids.includes('melenchon'))
  assert.ok(ids.includes('candidat-custom'))
  assert.ok(!ids.includes('retailleau'))
  assert.ok(!ids.includes('custom-sans-programme'))
  assert.equal(resultat.version, 3)
  assert.equal(resultat.candidats.find((c) => c.id === 'melenchon').nom, 'Nom édité')
  assert.ok(resultat.candidats.every((c) => c.programmeDisponible === undefined))
  assert.equal(resultat.legendes.retailleau, undefined)
  assert.equal(resultat.legendes['custom-sans-programme'], undefined)
  assert.equal(resultat.legendes['candidat-custom'], 'Légende personnalisée')
  assert.equal(resultat.sourcesBase, undefined)

  const questionFusionnee = resultat.questions.find((q) => q.id === questionSource.id)
  assert.equal(questionFusionnee.positions.melenchon.source, 'Position éditée')
  assert.equal(questionFusionnee.positions.retailleau, undefined)
  assert.equal(questionFusionnee.positions['candidat-custom'], undefined)
  assert.ok(Object.values(questionFusionnee.positions).every((position) => position.base === undefined))

  const questionCustom = resultat.questions.find((q) => q.id === 'question-custom')
  assert.equal(questionCustom.positions.retailleau, undefined)
  assert.equal(questionCustom.positions['custom-sans-programme'], undefined)
  assert.equal(questionCustom.positions['candidat-custom'].source, 'Programme personnalisé')

  const apresRepublication = harmoniserContenu({
    ...resultat,
    candidats: [
      ...resultat.candidats,
      { id: 'retailleau', nom: 'Bruno Retailleau', programme: 'https://example.fr/nouveau-programme' },
    ],
  })
  assert.ok(apresRepublication.candidats.some((c) => c.id === 'retailleau'))
})

test('la migration v3 actualise la source Le Pen sans filtrer le contenu v2', () => {
  const source = CANDIDATS.find((c) => c.id === 'lepen')
  const resultat = harmoniserContenu({
    version: 2,
    candidats: [
      {
        id: 'lepen',
        nom: 'Marine Le Pen',
        programme: 'https://rassemblementnational.fr/',
        sourceLabel: 'Ancienne source',
        couleur: '#123456',
        statut: 'declare',
      },
      { id: 'custom-conserve', nom: 'Candidat personnalisé sans URL' },
    ],
    questions: [],
    legendes: {},
    themes: {},
    infos: {},
  })
  const lepen = resultat.candidats.find((c) => c.id === 'lepen')
  assert.equal(resultat.version, 3)
  assert.equal(lepen.programme, source.programme)
  assert.equal(lepen.sourceLabel, source.sourceLabel)
  assert.equal(lepen.programmeLabel, source.programmeLabel)
  assert.equal(lepen.couleur, '#123456')
  assert.ok(resultat.candidats.some((c) => c.id === 'custom-conserve'))
})
