import { useEffect } from 'react'
import { CheckCircle2, Info, X } from 'lucide-react'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <span className="section-kicker" style={{ marginBottom: '0.4rem' }}>
              {project.category}
            </span>
            <h3
              id="project-modal-title"
              style={{
                margin: 0,
                fontFamily: 'var(--font-display)',
                fontSize: '1.65rem',
              }}
            >
              {project.title} — {project.subtitle}
            </h3>
          </div>

          <button
            type="button"
            className="modal-close"
            aria-label="Close project details"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <p style={{ margin: '0 0 1.25rem', color: 'var(--text-secondary)' }}>
          {project.overview}
        </p>

        <h4 className="detail-block-label">
          {project.isConcept ? 'Key Focus Areas' : 'Key Features'}
        </h4>
        <ul className="modal-features">
          {project.features.map((feat) => (
            <li key={feat}>
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        <h4 className="detail-block-label">
          {project.isConcept ? 'Concept Scope' : 'Technologies Used'}
        </h4>
        <ul className="project-tags">
          {project.technologies.map((tech) => (
            <li key={tech} className="project-tag">
              {tech}
            </li>
          ))}
        </ul>

        {project.isConcept && (
          <div className="concept-notice">
            <Info
              size={16}
              aria-hidden="true"
              style={{ verticalAlign: 'text-bottom', marginRight: '0.45rem' }}
            />
            Presented as an ideathon concept proposal rather than a completed
            production AI system.
          </div>
        )}
      </div>
    </div>
  )
}
