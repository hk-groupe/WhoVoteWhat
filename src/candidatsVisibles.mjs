export function estCandidatAffichable(candidat) {
  return candidat?.statut === 'officiel'
    && candidat.programmeDisponible === true
    && typeof candidat.programme === 'string'
    && candidat.programme.trim().length > 0
}

export function filtrerDonneesPubliques(donnees = {}) {
  const candidats = (donnees.candidats ?? []).filter(estCandidatAffichable)
  const idsVisibles = new Set(candidats.map((c) => c.id))
  const questions = (donnees.questions ?? []).map((question) => ({
    ...question,
    positions: Object.fromEntries(
      Object.entries(question.positions ?? {}).filter(([id, position]) => idsVisibles.has(id) && position && !position.base)
    ),
  })).filter((question) => Object.keys(question.positions).length > 0)
  const legendes = Object.fromEntries(
    Object.entries(donnees.legendes ?? {}).filter(([id]) => idsVisibles.has(id))
  )

  return {
    ...donnees,
    candidats,
    questions,
    legendes,
    sourcesBase: {},
  }
}

export function filtrerPropositionsProgrammes(propositions, candidats) {
  const idsVisibles = new Set(candidats.filter(estCandidatAffichable).map((c) => c.id))
  return Object.fromEntries(
    Object.entries(propositions).filter(([id, liste]) => idsVisibles.has(id) && Array.isArray(liste) && liste.length > 0)
  )
}
