import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/portfolioData'
import { useScrollReveal } from '../hooks/useScrollReveal'
import ProjectThumbnail from './ProjectThumbnail'

export default function Projects({ onSelectProject }) {
  const [sectionRef, isVisible] = useScrollReveal()

  const handleCardMove = (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    card.style.transform = `perspective(1000px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-6px)`
  }

  const handleCardLeave = (event) => {
    event.currentTarget.style.transform = ''
  }

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`section reveal ${isVisible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">03 · Featured Projects</span>
          <h2 className="section-title">Selected Builds &amp; Concepts</h2>
          <p className="section-subtitle">
            Academic software applications and ideathon concepts crafted to
            explore desktop interfaces, relational databases, core algorithms,
            and digital safety.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article
              key={project.id}
              className="glass-card project-card"
              onPointerMove={handleCardMove}
              onPointerLeave={handleCardLeave}
            >
              <div className="project-thumb">
                <ProjectThumbnail theme={project.accentTheme} />
                <span className="project-category-badge">
                  {project.category}
                </span>
              </div>

              <div className="project-body">
                <div className="project-title-row">
                  <h3>{project.title}</h3>
                  <span className="project-subtitle">{project.subtitle}</span>
                </div>

                <p className="project-desc">{project.shortDescription}</p>

                <ul className="project-tags">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="project-tag">
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="project-footer">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onSelectProject(project)}
                  >
                    <span>View Details</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
