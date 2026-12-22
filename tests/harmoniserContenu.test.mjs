import test from 'node:test'
import assert from 'node:assert/strict'
import { CANDIDATS } from '../src/data/programmes.mjs'

process.env.NODE_ENV = 'test'
process.env.CLE_SECRETE = 'test'

const { harmoniserContenu } = await import('../server/index.mjs')

test('la migration initialise seulement un indicateur programmeDisponible absent', () => {
  const premier = CANDIDATS[0]
  const deuxieme = CANDIDATS[1]
  const contenu = {
    candidats: [
      { id: premier.id, nom: 'Nom édité' },
      { id: deuxieme.id, nom: deuxieme.nom, programmeDisponible: false },
    ],
    questions: [],
    legendes: {},
    themes: {},
    infos: {},
    sourcesBase: {},
  }

  const resultat = harmoniserContenu(contenu)
  const premierFusionne = resultat.candidats.find((c) => c.id === premier.id)
  const deuxiemeFusionne = resultat.candidats.find((c) => c.id === deuxieme.id)

  assert.equal(premierFusionne.nom, 'Nom édité')
  assert.equal(premierFusionne.programmeDisponible, premier.programmeDisponible)
  assert.equal(deuxiemeFusionne.programmeDisponible, false)
  assert.equal(resultat.candidats.length, CANDIDATS.length)
})
