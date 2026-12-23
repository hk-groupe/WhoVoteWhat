import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { CANDIDATS } from '../src/data/programmes.mjs'
import { genererBrouillonsPositionsQuiz } from '../scripts/generer-positions-quiz.mjs'
import { lireBrouillons } from '../server/brouillons-positions.mjs'
import { URL_ACTUALITES_LEPEN, URL_MATERIEL_LEPEN } from '../scripts/lib/lepen.mjs'

const lepen = CANDIDATS.find((c) => c.id === 'lepen')
const articleUrl = 'https://marinelepen.com/actualites/reforme-des-retraites'
const documentUrl = 'https://marinelepen.com/materiel-de-campagne/une-energie-moins-chere/123'
const capture = JSON.stringify({ title: 'Une énergie moins chère', type: 'Tract', url: documentUrl })
  .replaceAll('"', '\\u0022')
  .replaceAll('/', '\\/')
const materiauFixture = `<div x-data="preview: JSON.parse('${capture}')"></div>`
const listeFixture = `<a href="/actualites/reforme-des-retraites">Actualités 24 novembre 2026 Réforme des retraites Lire l’article</a>`
const articleFixture = '<html><body><article><p>Porter le SMIC à 1 600 € net par mois dès le début du mandat pour augmenter le pouvoir d’achat des salariés.</p></article></body></html>'
const htmlSecours = '<html><body><p>Porter le SMIC à 1 600 € net par mois dès le début du mandat pour augmenter le pouvoir d’achat des salariés.</p></body></html>'

test('l’extracteur dédié Le Pen produit des brouillons sans repli ni modification des positions validées', async () => {
  const dossier = await mkdtemp(path.join(tmpdir(), 'wvw-generation-lepen-'))
  try {
    const fetchImpl = async (url) => {
      if (url === URL_MATERIEL_LEPEN) return { ok: true, text: async () => materiauFixture }
      if (url === URL_ACTUALITES_LEPEN) return { ok: true, text: async () => listeFixture }
      if (url === `${URL_ACTUALITES_LEPEN}?page=2`) return { ok: true, text: async () => '' }
      if (url === articleUrl) return { ok: true, text: async () => articleFixture }
      throw new Error(`URL inattendue : ${url}`)
    }
    const rapport = await genererBrouillonsPositionsQuiz({
      dossierDonnees: dossier,
      candidatIds: ['lepen'],
      fetchImpl,
      maintenant: '2026-12-23T00:00:00.000Z',
    })
    assert.equal(rapport.statut, 'ok')
    assert.equal(rapport.sources.lepen.type, 'extracteur-lepen')
    assert.equal(rapport.sources.lepen.secours, false)
    assert.equal(rapport.erreurs.length, 0)
    assert.equal(rapport.positionsValideesModifiees, false)
    assert.ok(rapport.nbBrouillons > 0)
    const donnees = await lireBrouillons(dossier)
    assert.ok(donnees.brouillons.every((b) => !b.sourceSecours))
  } finally {
    await rm(dossier, { recursive: true, force: true })
  }
})

test('un échec de l’extracteur reste signalé si le site officiel de secours prend le relais', async () => {
  const dossier = await mkdtemp(path.join(tmpdir(), 'wvw-generation-lepen-secours-'))
  try {
    const fetchImpl = async (url) => {
      if (url === URL_MATERIEL_LEPEN || url.startsWith(URL_ACTUALITES_LEPEN)) {
        return { ok: false, status: 503, text: async () => '' }
      }
      if (url === lepen.site) return { ok: true, status: 200, text: async () => htmlSecours }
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
    assert.match(rapport.erreurs[0].message, /Extracteur Le Pen/)
    assert.equal(rapport.positionsValideesModifiees, false)
    const donnees = await lireBrouillons(dossier)
    assert.ok(donnees.brouillons.some((b) => b.questionId === 'smic' && b.sourceSecours))
  } finally {
    await rm(dossier, { recursive: true, force: true })
  }
})
