import React from 'react'
import { STATUTS } from './data/programmes.mjs'

export function BadgeStatut({ statut }) {
  const s = STATUTS[statut]
  if (!s) return null
  return (
    <span className="infobulle" tabIndex={0}>
      <em className="badge-statut" style={{ background: s.couleur }}>{s.emoji} {s.label}</em>
      <span className="infobulle-texte" role="tooltip" style={{ background: s.couleur }}>{s.aide}</span>
    </span>
  )
}

export function BadgeProgramme({ nom }) {
  return (
    <span className="infobulle" tabIndex={0}>
      <em className="badge-statut" style={{ background: '#0096c7' }}>📄 Programme publié</em>
      <span className="infobulle-texte" role="tooltip" style={{ background: '#0096c7' }}>
        {nom} a publié son programme de campagne 2027 : les propositions affichées sont directement issues de ce programme.
      </span>
    </span>
  )
}
