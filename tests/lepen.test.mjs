import test from 'node:test'
import assert from 'node:assert/strict'
import { CANDIDATS } from '../src/data/programmes.mjs'
import {
  extraireDocumentsLePen,
  extraireLePen,
  extraireLiensArticlesLePen,
  extraireParagraphesArticleLePen,
  URL_ACTUALITES_LEPEN,
  URL_MATERIEL_LEPEN,
} from '../scripts/lib/lepen.mjs'

function previewHtml(preview) {
  const capture = JSON.stringify(preview).replaceAll('"', '\\u0022').replaceAll('/', '\\/')
  return `<div x-data="preview: JSON.parse('${capture}')"></div>`
}

const documentTract = {
  title: 'Une énergie moins chère',
  type: 'Tract',
  url: 'https://marinelepen.com/materiel-de-campagne/une-energie-moins-chere/123',
}
const articleUrl = 'https://marinelepen.com/actualites/reforme-des-retraites'
const materiauFixture = [
  previewHtml(documentTract),
  previewHtml({ title: 'Pour la France, Marine Présidente.', type: 'Visuel', url: 'https://marinelepen.com/visuel/123' }),
  previewHtml({ title: 'Aux maires de France', type: 'Lettre', url: 'https://marinelepen.com/materiel-de-campagne/aux-maires/123' }),
  previewHtml({ title: 'Document externe', type: 'Tract', url: 'https://example.fr/document' }),
].join('\n')
const listeFixture = `
  <a href="/actualites/reforme-des-retraites">Actualités 24 novembre 2026 Réforme des retraites Lire l’article</a>
  <a href="/actualites/discours-de-colmar">Discours 18 décembre 2026 Discours de Colmar Lire l’article</a>
  <a href="/actualites/nouvelles-nominations">Communiqués Nouvelles nominations Lire l’article</a>
  <a href="https://example.fr/actualites/externe">Actualités Externe Lire l’article</a>
`
const articleFixture = `<html><body><article>
  <h1>Marine Le Pen présente sa réforme des retraites</h1>
  <p>Porter le SMIC à 1 600 € net par mois dès le début du mandat pour augmenter le pouvoir d’achat des salariés.</p>
  <p>Partager</p>
  <p>Aller au contenu principal et rejoindre la newsletter du site.</p>
</article></body></html>`

test('les tracts et lettres sont extraits avec leur URL, sans visuels ni liens externes', () => {
  const documents = extraireDocumentsLePen(materiauFixture)
  assert.equal(documents.length, 2)
  assert.deepEqual(documents.map((d) => d.texte), ['Une énergie moins chère', 'Aux maires de France'])
  assert.equal(documents[0].url, documentTract.url)
})

test('seuls les articles éditoriaux officiels sont retenus', () => {
  const liens = extraireLiensArticlesLePen(listeFixture)
  assert.equal(liens.length, 1)
  assert.equal(liens[0].url, articleUrl)
})

test('les paragraphes des articles sont extraits sans la navigation', () => {
  const paragraphes = extraireParagraphesArticleLePen(articleFixture, articleUrl)
  assert.ok(paragraphes.some((p) => p.texte.includes('Porter le SMIC')))
  assert.ok(paragraphes.every((p) => p.url === articleUrl))
  assert.ok(paragraphes.every((p) => !/Partager|Aller au contenu/.test(p.texte)))
})

test('la collecte combine documents et articles avec déduplication', async () => {
  const avertissements = []
  const fetchImpl = async (url) => {
    if (url === URL_MATERIEL_LEPEN) return { ok: true, text: async () => materiauFixture }
    if (url === URL_ACTUALITES_LEPEN) return { ok: true, text: async () => listeFixture }
    if (url === `${URL_ACTUALITES_LEPEN}?page=2`) return { ok: true, text: async () => '' }
    if (url === articleUrl) return { ok: true, text: async () => articleFixture }
    throw new Error(`URL inattendue : ${url}`)
  }
  const propositions = await extraireLePen({ fetchImpl, avertir: (message) => avertissements.push(message) })
  assert.ok(propositions.some((p) => p.texte === 'Une énergie moins chère'))
  assert.ok(propositions.some((p) => p.texte.includes('Porter le SMIC')))
  assert.equal(avertissements.length, 0)
  assert.ok(propositions.every((p) => p.url.startsWith('https://marinelepen.com/')))
})

test('Le Pen utilise l’URL officielle lisible et son libellé de documents', () => {
  const candidat = CANDIDATS.find((c) => c.id === 'lepen')
  assert.equal(candidat.programme, URL_MATERIEL_LEPEN)
  assert.equal(candidat.programmeLabel, '📄 Mesures et documents officiels 2027 ↗')
  assert.doesNotMatch(candidat.programme, /rassemblementnational\.fr/)
})
