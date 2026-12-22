import React from 'react'
import { BadgeProgramme } from './Badges.jsx'

export default function LegendeLabels() {
  return (
    <div className="bloc legende-statuts">
      <h3>🔑 Des programmes 2027 publiés</h3>
      <p>
        En attendant la liste officielle du Conseil constitutionnel, le site présente les candidats ayant publié leur
        programme 2027. Les candidats sans programme ne sont pas intégrés au site.
      </p>
      <ul>
        <li><BadgeProgramme nom="Le candidat" /></li>
      </ul>
    </div>
  )
}
