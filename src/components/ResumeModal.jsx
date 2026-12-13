import { useEffect } from 'react'
import { FileText, Mail, X } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'

/**
 * Shown only when no resume PDF has been copied into the project yet,
 * avoiding fake downloads or broken 404 links.
 */
export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-panel"
        style={{ maxWidth: '520px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
            <FileText size={22} color="#C43B59" aria-hidden="true" />
            <h3
              id="resume-modal-title"
              style={{ margin: 0, fontFamily: 'var(--font-display)' }}
            >
              Resume PDF Pending
            </h3>
          </div>
          <button
            type="button"
            className="modal-close"
            aria-label="Close resume notice"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <p style={{ margin: '0 0 1.25rem', color: 'var(--text-secondary)' }}>
          No resume PDF file has been copied into the project&apos;s{' '}
          <code>assets/</code> folder yet. To keep downloads authentic, no
          placeholder file is served. You can request my latest resume directly
          via email below.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <a
            href={`mailto:${personalInfo.email}?subject=Resume%20Request%20-%20Divyesh%20Angane`}
            className="btn btn-primary btn-sm"
          >
            <Mail size={16} aria-hidden="true" />
            <span>Request via Email</span>
          </a>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
