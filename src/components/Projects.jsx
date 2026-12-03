import { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import TiltCard from './TiltCard';

export default function Projects() {
  const [activeModalProject, setActiveModalProject] = useState(null);
  const [ref, visible] = useReveal();

  return (
    <section id="projects" className="section">
      <div ref={ref} className={`container reveal ${visible ? 'reveal--visible' : ''}`}>
        <div className="section-header">
          <span className="section-tag">03 // FEATURED WORK</span>
          <h2 className="section-title">
            Selected <span className="text-red">Projects</span>
          </h2>
          <p className="section-subtitle">
            Real-world problem solving combining software design, web interfaces, and database structure.
          </p>
        </div>

        <div className="projects__grid">
          {PROJECTS.map((project) => (
            <TiltCard key={project.id} className="project-card project-card--featured glass-panel" maxTilt={6}>
              <div className="project-card__visual">
                <div className="project-visual-grid" aria-hidden="true" />
                <div className="project-visual-hud">
                  <span className="hud-pill">{project.status}</span>
                  <span className="hud-code">PROJECT // 0{PROJECTS.indexOf(project) + 1}</span>
                </div>
                <div className="project-visual-emblem">
                  <div className="emblem-ring" aria-hidden="true" />
                  <div className="emblem-core">
                    <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                      <line x1="12" y1="22.08" x2="12" y2="12" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="project-card__body">
                <div className="project-card__header">
                  <div>
                    <h3 className="project-card__title">{project.title}</h3>
                    <p className="project-card__subtitle">{project.subtitle}</p>
                  </div>
                </div>

                <p className="project-card__desc">{project.description}</p>

                <ul className="project-card__highlights">
                  {project.highlights.map((item, idx) => (
                    <li key={idx}>
                      <span className="highlight-bullet" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="project-card__tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-card__actions">
                  <button
                    type="button"
                    className="btn btn--primary btn--sm"
                    onClick={() => setActiveModalProject(project)}
                  >
                    <span>System Overview</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                    </svg>
                  </button>
                  <a href="#contact" className="btn btn--outline btn--sm">
                    <span>Discuss Project</span>
                  </a>
                </div>
              </div>
            </TiltCard>
          ))}

        </div>
      </div>

      {/* Interactive Project System Modal */}
      {activeModalProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setActiveModalProject(null)}
        >
          <div className="modal-panel glass-panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close modal"
              onClick={() => setActiveModalProject(null)}
            >
              ✕
            </button>
            <span className="section-tag">SYSTEM ARCHITECTURE</span>
            <h3 id="modal-project-title" className="modal-title">
              {activeModalProject.title} — {activeModalProject.subtitle}
            </h3>
            <p className="modal-desc">{activeModalProject.description}</p>

            <div className="modal-modules">
              {activeModalProject.highlights.map((highlight, index) => (
                <div className="module-box" key={highlight}>
                  <h4>0{index + 1}. Key Feature</h4>
                  <p>{highlight}</p>
                </div>
              ))}
            </div>

            <div className="project-card__tags">
              {activeModalProject.tags.map((tag) => (
                <span key={tag} className="tech-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
