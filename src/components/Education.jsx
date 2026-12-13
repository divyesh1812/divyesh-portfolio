import { GraduationCap } from 'lucide-react'
import { education } from '../data/portfolioData'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Education() {
  const [sectionRef, isVisible] = useScrollReveal()

  return (
    <section
      id="education"
      ref={sectionRef}
      className={`section reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">04 · Education</span>
          <h2 className="section-title">Academic Background</h2>
        </div>

        <article className="glass-card timeline-card">
          <div className="edu-main">
            <div className="edu-icon" aria-hidden="true">
              <GraduationCap size={26} />
            </div>
            <div>
              <h3>{education.degree}</h3>
              <p className="edu-institute">{education.institute}</p>
            </div>
          </div>

          <div className="edu-badges">
            <span className="edu-pill">{education.period}</span>
            <span className="edu-pill edu-pill--accent">
              {education.expectedGraduation}
            </span>
          </div>
        </article>
      </div>
    </section>
  )
}
