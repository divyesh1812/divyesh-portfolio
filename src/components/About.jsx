import { Code2, Compass, Database, Globe, Lightbulb } from 'lucide-react'
import {
  aboutHighlights,
  personalInfo,
} from '../data/portfolioData'
import { useScrollReveal } from '../hooks/useScrollReveal'

const highlightIcons = [Code2, Lightbulb, Database, Compass]

export default function About() {
  const [sectionRef, isVisible] = useScrollReveal()

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`section reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">01 · About Me</span>
          <h2 className="section-title">
            Engineering Mindset, Grounded in Practical Code
          </h2>
          <p className="section-subtitle">
            Computer Engineering undergraduate focused on building reliable
            software, learning core fundamentals deeply, and solving problems
            with clarity.
          </p>
        </div>

        <div className="about-grid">
          <div className="glass-card about-statement-card">
            <blockquote className="about-quote">
              “{personalInfo.intro}”
            </blockquote>

            <div className="about-focus">
              <h3 className="detail-block-label">Current focus</h3>
              <p>
                Building a strong foundation in programming, databases, and
                software development through coursework and project work.
              </p>
            </div>
          </div>

          <div className="about-highlights-grid">
            {aboutHighlights.map((item, idx) => {
              const Icon = highlightIcons[idx] || Code2
              return (
                <article key={item.title} className="glass-card highlight-card">
                  <div className="highlight-icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
