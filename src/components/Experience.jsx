import { Award, Code, ExternalLink } from 'lucide-react'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Experience() {
  const [sectionRef, isVisible] = useScrollReveal()

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className={`section reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">
            05 · Certifications &amp; Activities
          </span>
          <h2 className="section-title">
            Certifications &amp; Academic Activities
          </h2>
          <p className="section-subtitle">
            A concise record of the activities and credentials currently
            included in this portfolio.
          </p>
        </div>

        <div className="experience-layout">
          <div className="activities-stack">
            <article className="glass-card activity-card">
              <div className="highlight-icon" aria-hidden="true">
                <Code size={20} />
              </div>
              <div>
                <h3>Project-based learning</h3>
                <p>
                  Portfolio projects include RentMate, 4ByteGames, Advanced
                  Calculator, and RakshaNet, which is presented as an ideathon
                  concept.
                </p>
              </div>
            </article>
          </div>

          <aside className="glass-card cert-panel" aria-label="Certifications">
            <div className="cert-panel-header">
              <Award size={22} aria-hidden="true" />
              <h3>Certifications</h3>
            </div>

            <div className="cert-item">
              <div className="cert-title-row">
                <Award size={19} aria-hidden="true" />
                <h4>Ideathon – Certificate of Participation</h4>
              </div>

              <ul className="cert-details">
                <li>
                  Received a Certificate of Participation for participating in
                  a college Ideathon.
                </li>
                <li>
                  Gained experience in innovative thinking, idea development,
                  teamwork, and problem-solving.
                </li>
              </ul>

              <div className="cert-actions">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm cert-view-button"
                  disabled
                  aria-describedby="cert-file-note"
                  title="Certificate file will be linked once provided"
                >
                  <ExternalLink size={16} aria-hidden="true" />
                  <span>View Certificate</span>
                </button>
                <span id="cert-file-note" className="cert-link-note">
                  Available once you provide the certificate file.
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
