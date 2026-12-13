import {
  BookOpen,
  Cpu,
  Database,
  Globe,
  Layers,
  Terminal,
  Wrench,
} from 'lucide-react'
import { skillCategories } from '../data/portfolioData'
import { useScrollReveal } from '../hooks/useScrollReveal'

const categoryIcons = {
  'Programming Languages': Terminal,
  'Web Technologies': Globe,
  Database: Database,
  'Core Concepts': Layers,
  Tools: Wrench,
  'Currently Learning': BookOpen,
}

export default function Skills() {
  const [sectionRef, isVisible] = useScrollReveal()

  return (
    <section
      id="skills"
      ref={sectionRef}
      className={`section reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">02 · Technical Skills</span>
          <h2 className="section-title">Core Stack &amp; Tooling</h2>
          <p className="section-subtitle">
            Technologies and computer science fundamentals applied across my
            academic coursework and software projects.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((group) => {
            const Icon = categoryIcons[group.category] || Cpu
            return (
              <article key={group.category} className="glass-card skill-card">
                <div className="skill-card-head">
                  <div className="skill-card-icon" aria-hidden="true">
                    <Icon size={19} />
                  </div>
                  <h3>{group.category}</h3>
                </div>

                <ul className="chip-list">
                  {group.items.map((skill) => (
                    <li key={skill} className="chip">
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
