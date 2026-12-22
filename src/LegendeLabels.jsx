import React from 'react'
import { BadgeStatut, BadgeProgramme } from './Badges.jsx'

export default function LegendeLabels() {
  return (
    <div className="bloc legende-statuts">
      <h3>🔑 Une sélection vérifiée</h3>
      <p>Seules les candidatures officielles disposant déjà d'un programme 2027 sont présentées sur le site.</p>
      <ul>
        <li><BadgeStatut statut="officiel" /></li>
        <li><BadgeProgramme publie nom="Le candidat" /></li>
      </ul>
    </div>
  )
}
