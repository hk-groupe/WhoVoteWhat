import test from 'node:test'
import assert from 'node:assert/strict'
import { EventEmitter } from 'node:events'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'

test('le workflow API authentifié valide et rejette les brouillons sans serveur réseau', async () => {
  const dossier = await mkdtemp(path.join(tmpdir(), 'wvw-api-brouillons-'))
  process.env.NODE_ENV = 'test'
  process.env.DOSSIER_DONNEES = dossier
  process.env.CLE_SECRETE = 'test'
  try {
    const { initialiser, route } = await import('../server/index.mjs')
    const { ecrireBrouillons } = await import('../server/brouillons-positions.mjs')
    const { CANDIDATS, QUESTIONS } = await import('../src/data/programmes.mjs')
    await initialiser()

    const appel = async (method, url, { jeton, corps } = {}) => {
      const req = new EventEmitter()
      req.method = method
      req.url = url
      req.headers = { host: 'localhost', ...(jeton ? { authorization: `Bearer ${jeton}` } : {}) }
      const res = {
        statusCode: 0,
        headers: {},
        body: null,
        setHeader(nom, valeur) { this.headers[nom] = valeur },
        writeHead(code, headers) { this.statusCode = code; Object.assign(this.headers, headers) },
        end(contenu) { this.body = contenu ? JSON.parse(contenu) : null },
      }
      const traitement = route(req, res)
      process.nextTick(() => {
        if (corps !== undefined) req.emit('data', Buffer.from(JSON.stringify(corps)))
        req.emit('end')
      })
      await traitement
      return res
    }

    const refuse = await appel('GET', '/api/admin/positions-a-verifier')
    assert.equal(refuse.statusCode, 401)
    const connexion = await appel('POST', '/api/admin/connexion', {
      corps: { identifiant: 'admin', motDePasse: 'admin' },
    })
    assert.equal(connexion.statusCode, 200)
    const jeton = connexion.body.jeton
    const question = QUESTIONS[0]
    const base = {
      candidatId: 'melenchon',
      candidatNom: 'Jean-Luc Mélenchon',
      questionId: question.id,
      question: question.texte,
      sourceProgramme: 'https://example.fr/programme',
      moteur: 'test',
      similarite: 0.9,
      positionProposee: 0,
    }
    await ecrireBrouillons(dossier, {
      genereLe: '2026-12-23T00:00:00.000Z',
      moteur: 'test',
      brouillons: [
        { ...base, id: 'accepter', citation: 'Citation à accepter', url: 'https://example.fr/a' },
        { ...base, id: 'rejeter', citation: 'Citation à rejeter', url: 'https://example.fr/b' },
      ],
    })

    const liste = await appel('GET', '/api/admin/positions-a-verifier', { jeton })
    assert.equal(liste.statusCode, 200)
    assert.equal(liste.body.brouillons.length, 2)
    const accepte = await appel('POST', '/api/admin/positions-a-verifier/accepter', {
      jeton,
      corps: { decision: 'accepter', position: 1 },
    })
    assert.equal(accepte.statusCode, 200)
    assert.equal(accepte.body.question.positions.melenchon.position, 1)
    assert.equal(accepte.body.question.positions.melenchon.verification.par, 'admin')
    assert.equal(accepte.body.brouillons.length, 1)

    const rejete = await appel('POST', '/api/admin/positions-a-verifier/rejeter', {
      jeton,
      corps: { decision: 'rejeter' },
    })
    assert.equal(rejete.statusCode, 200)
    assert.equal(rejete.body.question, null)
    assert.equal(rejete.body.brouillons.length, 0)

    const publicContenu = await appel('GET', '/api/contenu')
    const position = publicContenu.body.questions.find((q) => q.id === question.id).positions.melenchon
    assert.equal(position.position, 1)
    assert.equal(position.source, 'Citation à accepter')
    assert.equal(position.url, 'https://example.fr/a')
    const listeFinale = await appel('GET', '/api/admin/positions-a-verifier', { jeton })
    assert.equal(listeFinale.body.brouillons.length, 0)

    const fichierContenu = path.join(dossier, 'contenu.json')
    const ancienContenu = JSON.parse(await readFile(fichierContenu, 'utf8'))
    ancienContenu.contenu.version = 2
    const ancienLePen = ancienContenu.contenu.candidats.find((c) => c.id === 'lepen')
    ancienLePen.programme = 'https://rassemblementnational.fr/'
    ancienLePen.sourceLabel = 'Ancienne source'
    delete ancienLePen.programmeLabel
    await writeFile(fichierContenu, JSON.stringify(ancienContenu, null, 2))

    const contenuMigre = await appel('GET', '/api/contenu')
    const sourceLePen = CANDIDATS.find((c) => c.id === 'lepen')
    assert.equal(contenuMigre.body.candidats.find((c) => c.id === 'lepen').programme, sourceLePen.programme)
    assert.equal(contenuMigre.body.questions.find((q) => q.id === question.id).positions.melenchon.position, 1)
    const contenuPersiste = JSON.parse(await readFile(fichierContenu, 'utf8'))
    assert.equal(contenuPersiste.contenu.version, 3)
    assert.equal(contenuPersiste.contenu.candidats.find((c) => c.id === 'lepen').programme, sourceLePen.programme)
    assert.ok(contenuPersiste.comptes.length > 0)
  } finally {
    delete process.env.DOSSIER_DONNEES
    delete process.env.CLE_SECRETE
    await rm(dossier, { recursive: true, force: true })
  }
})
