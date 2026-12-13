import { Award, Code } from 'lucide-react'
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
              <h4>No certifications listed</h4>
              <p>
                No verified certification details have been included in this
                portfolio.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
