import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import {
  appliquerDecisionBrouillon,
  ecrireBrouillons,
  lireBrouillons,
} from '../server/brouillons-positions.mjs'

const brouillon = {
  id: 'brouillon-1',
  candidatId: 'test',
  questionId: 'smic',
  citation: 'Porter le SMIC à 1 600 € net par mois.',
  url: 'https://example.fr/programme#smic',
  sourceProgramme: 'https://example.fr/programme',
  moteur: 'similarite-lexicale-v1',
  similarite: 0.8,
  positionProposee: 1,
}

const contenu = {
  candidats: [{ id: 'test', nom: 'Candidat Test' }],
  questions: [{ id: 'smic', positions: { test: { position: 0, source: 'Position validée actuelle' } } }],
}

test('accepter applique le choix humain et conserve la traçabilité sans modifier les autres positions', () => {
  const resultat = appliquerDecisionBrouillon(contenu, brouillon, {
    decision: 'accepter',
    position: -1,
    verificateur: 'admin',
    date: '2026-12-23T00:00:00.000Z',
  })
  const position = resultat.question.positions.test
  assert.equal(position.position, -1)
  assert.equal(position.source, brouillon.citation)
  assert.equal(position.url, brouillon.url)
  assert.equal(position.verification.par, 'admin')
  assert.equal(position.verification.brouillonId, brouillon.id)
  assert.equal(contenu.questions[0].positions.test.position, 0)
})

test('rejeter ne change aucune position et une décision invalide est refusée', () => {
  const resultat = appliquerDecisionBrouillon(contenu, brouillon, { decision: 'rejeter' })
  assert.equal(resultat.contenu, contenu)
  assert.equal(resultat.question, null)
  assert.throws(() => appliquerDecisionBrouillon(contenu, brouillon, { decision: 'accepter', position: 4 }), /Position invalide/)
})

test('les brouillons sont relus depuis leur fichier JSON', async () => {
  const dossier = await mkdtemp(path.join(tmpdir(), 'wvw-brouillons-'))
  try {
    await ecrireBrouillons(dossier, { genereLe: '2026-12-23T00:00:00.000Z', moteur: 'test', brouillons: [brouillon] })
    const relu = await lireBrouillons(dossier)
    assert.equal(relu.brouillons.length, 1)
    assert.equal(relu.brouillons[0].id, brouillon.id)
  } finally {
    await rm(dossier, { recursive: true, force: true })
  }
})
