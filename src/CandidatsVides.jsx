import React from 'react'

export default function CandidatsVides() {
  return (
    <div className="bloc disclaimer" role="status">
      <h2>📭 Aucun candidat à afficher pour le moment</h2>
      <p>
        Pour vous garantir une information fiable et à jour, Votons.app présente uniquement les
        <strong> candidatures officielles validées par le Conseil constitutionnel</strong> dont le
        <strong> programme 2027 est déjà disponible</strong>.
      </p>
      <p>Les candidats apparaîtront automatiquement dès que ces deux conditions seront remplies et vérifiées.</p>
      <ul className="points">
        <li>🏛️ <a href="https://www.conseil-constitutionnel.fr/" target="_blank" rel="noreferrer">Consulter le site officiel du Conseil constitutionnel ↗</a></li>
        <li>📄 <a href="https://programme-candidats.interieur.gouv.fr/" target="_blank" rel="noreferrer">Consulter les professions de foi du ministère de l'Intérieur ↗</a></li>
      </ul>
    </div>
  )
}
