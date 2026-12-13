import { Download } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'

/**
 * Renders a direct PDF download link when a resume file exists in assets/,
 * or triggers the resume status notice without creating a broken link.
 */
export default function ResumeButton({
  className = 'btn btn-primary',
  iconSize = 17,
  onMissingResume,
  onActionComplete,
}) {
  if (personalInfo.resumeUrl) {
    return (
      <a
        href={personalInfo.resumeUrl}
        download={personalInfo.resumeFileName}
        className={className}
        onClick={onActionComplete}
      >
        <Download size={iconSize} aria-hidden="true" />
        <span>Download Resume</span>
      </a>
    )
  }

  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        if (onActionComplete) onActionComplete()
        if (onMissingResume) onMissingResume()
      }}
    >
      <Download size={iconSize} aria-hidden="true" />
      <span>Download Resume</span>
    </button>
  )
}
