import { htmlVersTexte, nettoyerExtrait, normaliserTexte } from './texte-officiel.mjs'

export const URL_MATERIEL_LEPEN = 'https://marinelepen.com/materiel-de-campagne'
export const URL_ACTUALITES_LEPEN = 'https://marinelepen.com/actualites'

const UA = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36' }

function urlOfficielle(url, base) {
  try {
    const objet = new URL(url, base)
    if (objet.protocol !== 'https:' || !['marinelepen.com', 'www.marinelepen.com'].includes(objet.hostname)) return null
    return objet.href
  } catch {
    return null
  }
}

function decoderJs(texte) {
  return texte.replace(/\\(u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|[\s\S])/g, (_, code) => {
    if (code[0] === 'u' || code[0] === 'x') return String.fromCharCode(Number.parseInt(code.slice(1), 16))
    return ({ n: '\n', r: '\r', t: '\t', b: '\b', f: '\f', v: '\v' })[code] ?? code
  })
}

export function extraireDocumentsLePen(html, base = URL_MATERIEL_LEPEN) {
  const documents = []
  for (const correspondance of String(html).matchAll(/preview:\s*JSON\.parse\('((?:\\[\s\S]|[^'\\])*)'\)/g)) {
    try {
      const preview = JSON.parse(decoderJs(correspondance[1]))
      const type = normaliserTexte(preview.type)
      if (!['tract', 'lettre'].includes(type)) continue
      const texte = nettoyerExtrait(preview.title, 300)
      const url = urlOfficielle(preview.url ?? preview.download, base)
      if (texte.length >= 10 && url) documents.push({ texte, url })
    } catch {}
  }
  return documents
}

export function extraireLiensArticlesLePen(html, base = URL_ACTUALITES_LEPEN) {
  const liens = new Map()
  for (const correspondance of String(html).matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    const url = urlOfficielle(correspondance[1], base)
    if (!url || !new URL(url).pathname.startsWith('/actualites/')) continue
    const label = normaliserTexte(nettoyerExtrait(correspondance[2], 500))
    if (!label.includes('actualites') || /discours|communiques|nominations/.test(label)) continue
    liens.set(url, { url, label: nettoyerExtrait(correspondance[2], 300) })
  }
  return [...liens.values()]
}

export function extraireParagraphesArticleLePen(html, url) {
  const article = String(html).match(/<article\b[^>]*>([\s\S]*?)<\/article>/i)?.[1]
  if (!article) return []
  return htmlVersTexte(article)
    .split(/\n+|(?<=[.!?])\s+/)
    .map((texte) => texte.replace(/\s+/g, ' ').trim())
    .filter((texte) => texte.length >= 40 && texte.length <= 700)
    .filter((texte) => normaliserTexte(texte).split(' ').length >= 6)
    .filter((texte) => !/^(partager|lire l.article|je soutiens|faire un don|rejoignez|newsletter|commenter|copyright)/i.test(texte))
    .filter((texte) => !/aller au contenu|politique de confidentialite|mentions legales/i.test(texte))
    .slice(0, 40)
    .map((texte) => ({ texte, url }))
}

async function fetchHtml(url, fetchImpl) {
  const reponse = await fetchImpl(url, { redirect: 'follow', signal: AbortSignal.timeout(30000), headers: UA })
  if (!reponse.ok) throw new Error(`HTTP ${reponse.status} sur ${url}`)
  const type = reponse.headers?.get?.('content-type') ?? ''
  if (type && !type.includes('text/html')) throw new Error(`Contenu non HTML sur ${url} (${type})`)
  return reponse.text()
}

export async function extraireLePen(options = {}) {
  const fetchImpl = options.fetchImpl ?? fetch
  const avertir = options.avertir ?? ((message) => console.warn(message))
  const maxArticles = options.maxArticles ?? 8
  const pagesActualites = options.pagesActualites ?? 2
  const propositions = []

  try {
    const html = await fetchHtml(URL_MATERIEL_LEPEN, fetchImpl)
    propositions.push(...extraireDocumentsLePen(html))
  } catch (erreur) {
    avertir(`⚠️ Le Pen — documents : ${erreur.message}`)
  }

  const liens = new Map()
  for (let page = 1; page <= pagesActualites; page += 1) {
    const url = page === 1 ? URL_ACTUALITES_LEPEN : `${URL_ACTUALITES_LEPEN}?page=${page}`
    try {
      const html = await fetchHtml(url, fetchImpl)
      for (const lien of extraireLiensArticlesLePen(html, url)) liens.set(lien.url, lien)
    } catch (erreur) {
      avertir(`⚠️ Le Pen — actualités page ${page} : ${erreur.message}`)
    }
  }

  const articles = [...liens.values()].slice(0, maxArticles)
  const resultats = await Promise.allSettled(articles.map(async (lien) => {
    const html = await fetchHtml(lien.url, fetchImpl)
    return extraireParagraphesArticleLePen(html, lien.url)
  }))
  for (const [index, resultat] of resultats.entries()) {
    if (resultat.status === 'fulfilled') propositions.push(...resultat.value)
    else avertir(`⚠️ Le Pen — article ${articles[index].url} : ${resultat.reason.message}`)
  }

  const dedupliques = new Map()
  for (const proposition of propositions) {
    const cle = `${normaliserTexte(proposition.texte)}|${proposition.url}`
    if (!dedupliques.has(cle)) dedupliques.set(cle, proposition)
  }
  if (dedupliques.size === 0) throw new Error('Aucune source officielle Le Pen exploitable')
  return [...dedupliques.values()]
}
