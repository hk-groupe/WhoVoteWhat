const ENTITES = {
  amp: '&',
  apos: "'",
  agrave: 'à',
  ccedil: 'ç',
  ecirc: 'ê',
  eacute: 'é',
  egrave: 'è',
  icirc: 'î',
  laquo: '«',
  ldquo: '“',
  lsquo: '‘',
  nbsp: ' ',
  ocirc: 'ô',
  raquo: '»',
  rdquo: '”',
  rsquo: '’',
  ugrave: 'ù',
}

export function decoderEntites(texte) {
  return String(texte ?? '').replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (entite, code) => {
    if (code[0] === '#') {
      const hexa = code[1]?.toLowerCase() === 'x'
      const valeur = Number.parseInt(code.slice(hexa ? 2 : 1), hexa ? 16 : 10)
      if (!Number.isInteger(valeur) || valeur < 0 || valeur > 0x10ffff) return entite
      try {
        return String.fromCodePoint(valeur)
      } catch {
        return entite
      }
    }
    return ENTITES[code.toLowerCase()] ?? entite
  })
}

export function htmlVersTexte(html) {
  return decoderEntites(String(html ?? '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(?:p|li|h[1-6]|div|tr)>/gi, '\n')
    .replace(/<li\b[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, ' '))
    .split('\n')
    .map((ligne) => ligne.replace(/[\t\f\v ]+/g, ' ').trim())
    .filter(Boolean)
    .join('\n')
}

export function nettoyerExtrait(texte, longueur = 600) {
  const nettoye = htmlVersTexte(texte).replace(/\s+/g, ' ').trim()
  return nettoye.length > longueur ? `${nettoye.slice(0, longueur - 1).trimEnd()}…` : nettoye
}

export function normaliserTexte(texte) {
  return decoderEntites(texte)
    .toLowerCase()
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ')
}
