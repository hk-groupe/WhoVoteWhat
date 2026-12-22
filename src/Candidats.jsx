import React from 'react'
import { BadgeStatut, BadgeProgramme } from './Badges.jsx'
import LegendeLabels from './LegendeLabels.jsx'
import CandidatsVides from './CandidatsVides.jsx'

export default function Candidats({ donnees, onOuvrir }) {
  const candidats = donnees.candidats ?? []
  const themes = donnees.themes ?? {}
  const legendes = donnees.legendes ?? {}
  const questions = donnees.questions ?? []

  const engagementsParCandidat = (candidat) => {
    const parTheme = {}
    questions.forEach((q) => {
      const p = q.positions?.[candidat.id]
      if (!p || p.position !== 1 || !p.source) return
      if (!parTheme[q.theme]) parTheme[q.theme] = []
      parTheme[q.theme].push({ question: q, position: p })
    })
    return parTheme
  }

  return (
    <section className="candidats-page">
      <div className="bloc">
        <h2>👥 Les candidats</h2>
        <p>
          Cette page présente uniquement les <strong>candidatures officielles</strong> dont le
          <strong> programme 2027 est déjà disponible</strong>. Chaque proposition listée est directement issue du
          programme du candidat, sans étiquette « pour / contre ». Pour lire le détail complet, suivez le lien vers
          son programme officiel.
        </p>
      </div>
      {candidats.length === 0 ? <CandidatsVides /> : (
        <>
          <LegendeLabels />
          {candidats.map((c) => {
            const parTheme = engagementsParCandidat(c)
            const nbEngagements = Object.values(parTheme).reduce((n, l) => n + l.length, 0)
            return (
              <details key={c.id} className="details-candidat" style={{ borderColor: c.couleur }}>
                <summary className="resume-candidat">
                  <span className="dot" style={{ background: c.couleur, margin: 0 }}></span>
                  <strong>{c.parti}</strong>
                  <em>{c.nom}</em>
                  <BadgeStatut statut={c.statut} />
                  <BadgeProgramme publie nom={c.nom} />
                </summary>
                <div className="contenu-candidat">
                  <p className="synthese-candidat">{legendes[c.id]}</p>
                  <p className="source">Synthèse établie à partir du <a href={c.programme} target="_blank" rel="noreferrer">programme officiel — {c.sourceLabel} ↗</a></p>
                  <a className="lien-programme" href={c.programme} target="_blank" rel="noreferrer">
                    📄 Lire le programme officiel complet ↗
                  </a>
                  <a className="lien-programme" href={c.site} target="_blank" rel="noreferrer">
                    🌐 Site officiel du candidat ↗
                  </a>
                  {nbEngagements === 0 ? (
                    <p>Aucune proposition issue de son programme n'est encore enregistrée pour ce candidat.</p>
                  ) : (
                    <div className="points">
                      {Object.entries(parTheme).map(([theme, engagements]) => (
                        <details key={theme} className="details-theme-candidat">
                          <summary>{themes[theme]?.emoji} {themes[theme]?.label || theme} · {engagements.length} proposition{engagements.length > 1 ? 's' : ''}</summary>
                          <ul className="positions-liste">
                            {engagements.map(({ question, position }) => (
                              <li key={question.id} className="position-item">
                                {position.source}
                                <em className="source">— <a href={c.programme} target="_blank" rel="noreferrer">source : {c.sourceLabel || `programme officiel de ${c.nom}`} ↗</a></em>
                              </li>
                            ))}
                          </ul>
                        </details>
                      ))}
                    </div>
                  )}
                  <button className="btn-principal" onClick={() => onOuvrir(c.nom)}>
                    🎯 Tester ma compatibilité avec ce quiz
                  </button>
                </div>
              </details>
            )
          })}
        </>
      )}
    </section>
  )
}
