import { useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
} from 'lucide-react'
import { personalInfo } from '../data/portfolioData'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

export default function Contact() {
  const [sectionRef, isVisible] = useScrollReveal()
  const [copied, setCopied] = useState(false)
  const [copyFailed, setCopyFailed] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email)
      setCopied(true)
      setCopyFailed(false)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
      setCopyFailed(true)
    }
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`section reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">06 · Contact</span>
          <h2 className="section-title">Let&apos;s Connect</h2>
        </div>

        <div className="glass-card contact-card">
          <div className="contact-copy">
            <h3>Open to internships, collaborations &amp; developer conversations.</h3>
            <p>
              Whether you are a recruiter, internship coordinator, or fellow
              developer, feel free to reach out via email or connect on GitHub
              and LinkedIn.
            </p>

            <div className="contact-actions">
              <a
                href={`mailto:${personalInfo.email}`}
                className="btn btn-primary"
              >
                <Mail size={17} aria-hidden="true" />
                <span>Send an Email</span>
              </a>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCopyEmail}
              >
                {copied ? (
                  <>
                    <Check size={17} aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={17} aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
            <p className="copy-email-status" aria-live="polite">
              {copyFailed
                ? 'Could not copy automatically. Select the email address shown alongside.'
                : ''}
            </p>
          </div>

          <div className="contact-links-list">
            <a
              href={`mailto:${personalInfo.email}`}
              className="contact-link-tile"
            >
              <div className="contact-link-left">
                <Mail size={20} aria-hidden="true" />
                <div>
                  <span className="contact-link-label">Email</span>
                  <span className="contact-link-value">
                    {personalInfo.email}
                  </span>
                </div>
              </div>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link-tile"
            >
              <div className="contact-link-left">
                <GitHubIcon size={20} />
                <div>
                  <span className="contact-link-label">GitHub</span>
                  <span className="contact-link-value">
                    github.com/divyesh1812
                  </span>
                </div>
              </div>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link-tile"
            >
              <div className="contact-link-left">
                <LinkedInIcon size={20} />
                <div>
                  <span className="contact-link-label">LinkedIn</span>
                  <span className="contact-link-value">
                    linkedin.com/in/divyesh-angane-85458a3b9
                  </span>
                </div>
              </div>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>

            <div className="contact-link-tile" style={{ transform: 'none' }}>
              <div className="contact-link-left">
                <MapPin size={20} aria-hidden="true" />
                <div>
                  <span className="contact-link-label">Location</span>
                  <span className="contact-link-value">
                    {personalInfo.location}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
