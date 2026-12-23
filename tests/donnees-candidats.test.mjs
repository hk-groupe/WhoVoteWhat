import test from 'node:test'
import assert from 'node:assert/strict'
import { CANDIDATS, QUESTIONS, RESULTATS_LEGEND } from '../src/data/programmes.mjs'
import { PROPOSITIONS_PROGRAMMES } from '../src/data/propositions-programmes.mjs'

const idsCandidats = new Set(CANDIDATS.map((c) => c.id))

test('les cinq candidats avec programme publié sont conservés', () => {
  assert.deepEqual(CANDIDATS.map((c) => c.id), [
    'melenchon',
    'glucksmann',
    'attal',
    'philippe',
    'lepen',
  ])
  for (const candidat of CANDIDATS) {
    assert.match(candidat.programme, /^https:\/\//)
    assert.ok(candidat.sourceLabel)
    assert.equal(candidat.programmeDisponible, undefined)
  }
})

test('aucune position, légende ou proposition ne référence un candidat supprimé', () => {
  for (const question of QUESTIONS) {
    for (const [id, position] of Object.entries(question.positions ?? {})) {
      assert.ok(idsCandidats.has(id), `${id} est absent des candidats dans ${question.id}`)
      assert.equal(position.base, undefined, `Position de repli dans ${question.id}`)
    }
  }
  for (const id of Object.keys(RESULTATS_LEGEND)) {
    assert.ok(idsCandidats.has(id), `Légende orpheline : ${id}`)
  }
  for (const id of Object.keys(PROPOSITIONS_PROGRAMMES)) {
    assert.ok(idsCandidats.has(id), `Propositions orphelines : ${id}`)
  }
  for (const candidat of CANDIDATS) {
    assert.ok(RESULTATS_LEGEND[candidat.id], `Légende manquante : ${candidat.id}`)
  }
})
