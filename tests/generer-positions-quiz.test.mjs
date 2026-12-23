import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { CANDIDATS } from '../src/data/programmes.mjs'
import { genererBrouillonsPositionsQuiz } from '../scripts/generer-positions-quiz.mjs'
import { lireBrouillons } from '../server/brouillons-positions.mjs'

const lepen = CANDIDATS.find((c) => c.id === 'lepen')
const htmlProgramme = '<html><body><p>Porter le SMIC à 1 600 € net par mois dès le début du mandat pour augmenter le pouvoir d’achat des salariés.</p></body></html>'

test('le site officiel de secours produit des brouillons explicitement signalés sans modifier les positions validées', async () => {
  const dossier = await mkdtemp(path.join(tmpdir(), 'wvw-generation-secours-'))
  try {
    const fetchImpl = async (url) => {
      if (url === lepen.programme) return { ok: false, status: 307, text: async () => '' }
      if (url === lepen.site) return { ok: true, status: 200, text: async () => htmlProgramme }
      throw new Error(`URL inattendue : ${url}`)
    }
    const rapport = await genererBrouillonsPositionsQuiz({
      dossierDonnees: dossier,
      candidatIds: ['lepen'],
      fetchImpl,
      maintenant: '2026-12-23T00:00:00.000Z',
    })
    assert.equal(rapport.statut, 'partiel')
    assert.equal(rapport.sources.lepen.type, 'site-officiel-secours')
    assert.equal(rapport.sources.lepen.secours, true)
    assert.equal(rapport.erreurs[0].secours, true)
    assert.equal(rapport.positionsValideesModifiees, false)
    assert.ok(rapport.nbBrouillons > 0)
    const donnees = await lireBrouillons(dossier)
    assert.ok(donnees.brouillons.some((b) => b.questionId === 'smic' && b.sourceSecours))
  } finally {
    await rm(dossier, { recursive: true, force: true })
  }
})

test('le programme principal est utilisé sans repli lorsqu’il est lisible', async () => {
  const dossier = await mkdtemp(path.join(tmpdir(), 'wvw-generation-directe-'))
  try {
    const fetchImpl = async (url) => {
      assert.equal(url, lepen.programme)
      return { ok: true, status: 200, text: async () => htmlProgramme }
    }
    const rapport = await genererBrouillonsPositionsQuiz({
      dossierDonnees: dossier,
      candidatIds: ['lepen'],
      fetchImpl,
      maintenant: '2026-12-23T00:00:00.000Z',
    })
    assert.equal(rapport.statut, 'ok')
    assert.equal(rapport.sources.lepen.type, 'page-programme')
    const donnees = await lireBrouillons(dossier)
    assert.ok(donnees.brouillons.every((b) => !b.sourceSecours))
  } finally {
    await rm(dossier, { recursive: true, force: true })
  }
})
