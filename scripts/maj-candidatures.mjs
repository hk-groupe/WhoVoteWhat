import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { mettreAJourCandidatures } from './lib/conseil-constitutionnel.mjs'

export { mettreAJourCandidatures }

const estDirect = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href
if (estDirect) {
  const rapport = await mettreAJourCandidatures()
  console.log(JSON.stringify(rapport, null, 2))
  process.exitCode = rapport.statut === 'erreur' ? 1 : 0
}
