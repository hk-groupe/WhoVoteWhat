import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import {
  analyserListeOfficielle,
  appliquerStatutsOfficiels,
  extraireLiensCandidats,
  mettreAJourCandidatures,
} from '../scripts/lib/conseil-constitutionnel.mjs'

const page2027 = `<html><body>
  <h1>Décision n° 2027-123 PDR du 7 mars 2027</h1>
  <p>Article 1er. - La liste des candidats à l'élection du Président de la République est arrêtée comme suit :</p>
  <ul><li>Mme Marine LE PEN,</li><li>M. Jean-Luc MÉLENCHON,</li><li>Mme Nouvelle CANDIDATE,</li></ul>
  <p>Article 2. - Cette liste sera publiée au Journal officiel.</p>
</body></html>`

test('une liste 2027 du Conseil est reconnue et une liste 2022 ignorée', () => {
  const url = 'https://www.conseil-constitutionnel.fr/decision/2027/2027123PDR.htm'
  const analyse = analyserListeOfficielle(page2027, url)
  assert.equal(analyse.publiee, true)
  assert.deepEqual(analyse.candidatsDetectes.sort(), ['lepen', 'melenchon'])
  assert.ok(analyse.noms.includes('Nouvelle CANDIDATE'))
  assert.equal(analyserListeOfficielle(page2027.replaceAll('2027', '2022'), url.replaceAll('2027', '2022')).publiee, false)
  assert.equal(analyserListeOfficielle(page2027, 'https://example.fr/liste').publiee, false)
})

test('seuls les statuts des correspondances exactes passent officiel, sans ajouter de candidat', () => {
  const contenu = {
    candidats: [
      { id: 'lepen', nom: 'Marine Le Pen', statut: 'declare' },
      { id: 'melenchon', nom: 'Jean-Luc Mélenchon', statut: 'officiel', statutSource: { url: 'https://www.conseil-constitutionnel.fr/decision/2027/2027123PDR.htm' } },
      { id: 'attal', nom: 'Gabriel Attal', statut: 'declare' },
    ],
  }
  const source = { url: 'https://www.conseil-constitutionnel.fr/decision/2027/2027123PDR.htm' }
  const resultat = appliquerStatutsOfficiels(contenu, ['Marine LE PEN', 'Jean-Luc MÉLENCHON', 'Nouvelle CANDIDATE'], source, '2027-03-07T00:00:00.000Z')
  assert.equal(resultat.contenu.candidats[0].statut, 'officiel')
  assert.equal(resultat.contenu.candidats[2].statut, 'declare')
  assert.equal(resultat.contenu.candidats.length, 3)
  assert.deepEqual(resultat.changements.map((c) => c.id), ['lepen'])
  assert.deepEqual(resultat.nonDetectes, ['Gabriel Attal'])
  assert.deepEqual(resultat.nomsSansDossier, ['Nouvelle CANDIDATE'])
})

test('les liens externes sont exclus de la découverte des listes', () => {
  const html = `<a href="/decision/2027/2027123PDR.htm">Décision 2027-123 PDR</a><a href="https://example.fr/candidats">Liste des candidats</a>`
  const liens = extraireLiensCandidats(html, 'https://www.conseil-constitutionnel.fr/decisions')
  assert.equal(liens.length, 1)
  assert.equal(liens[0].url, 'https://www.conseil-constitutionnel.fr/decision/2027/2027123PDR.htm')
})

test('la mise à jour persistée conserve les comptes et écrit un rapport', async () => {
  const dossier = await mkdtemp(path.join(tmpdir(), 'wvw-conseil-'))
  try {
    const url = 'https://www.conseil-constitutionnel.fr/decision/2027/2027123PDR.htm'
    await writeFile(path.join(dossier, 'contenu.json'), JSON.stringify({
      contenu: { candidats: [{ id: 'lepen', nom: 'Marine Le Pen', statut: 'declare' }] },
      comptes: [{ identifiant: 'admin', role: 'admin' }],
    }))
    const fetchImpl = async () => ({ ok: true, text: async () => page2027 })
    const rapport = await mettreAJourCandidatures({ dossierDonnees: dossier, urlListe: url, fetchImpl, maintenant: '2027-03-07T00:00:00.000Z' })
    assert.equal(rapport.statut, 'ok')
    assert.equal(rapport.contenuMisAJour, true)
    const stocke = JSON.parse(await readFile(path.join(dossier, 'contenu.json'), 'utf8'))
    assert.equal(stocke.contenu.candidats[0].statut, 'officiel')
    assert.equal(stocke.comptes[0].identifiant, 'admin')
    assert.equal(JSON.parse(await readFile(path.join(dossier, 'rapport-candidatures.json'), 'utf8')).listeUrl, url)
  } finally {
    await rm(dossier, { recursive: true, force: true })
  }
})
