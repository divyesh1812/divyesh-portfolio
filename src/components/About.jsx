import Interactive3DCore from './Interactive3DCore';
import { PROFILE_INFO } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export default function About() {
  const [ref, visible] = useReveal();

  return (
    <section id="about" className="section">
      <div ref={ref} className={`container reveal ${visible ? 'reveal--visible' : ''}`}>
        <div className="section-header">
          <span className="section-tag">01 // ABOUT ME</span>
          <h2 className="section-title">About <span className="text-red">Me</span></h2>
        </div>

        <div className="about__grid">
          {/* Interactive 3D Core Card */}
          <div className="about__3d-panel glass-panel">
            <div className="panel-hud-top">
              <span className="hud-label">INTERACTIVE_3D_CORE</span>
              <span className="hud-hint">DRAG TO ROTATE</span>
            </div>
            <Interactive3DCore />
            <div className="about__terminal-bar">
              <span className="terminal-prompt">$ status:</span>
              <span className="terminal-value">Computer Engineering Student</span>
            </div>
          </div>

          {/* Authentic Bio & Focus Areas */}
          <div className="about__content">
            <div className="about__bio glass-panel">
              {PROFILE_INFO.aboutParagraphs.map((para, idx) => (
                <p key={idx} className="about__text">
                  {para}
                </p>
              ))}

              <div className="about__details">
                {[
                  ['Name', 'Divyesh Angane'],
                  ['Education', 'B.E. Computer Engineering'],
                  ['College', 'Xavier Institute of Engineering'],
                  ['Location', 'Mumbai, India'],
                  ['Experience', 'Fresher'],
                  ['Career Goal', 'Internship Opportunity']
                ].map(([label, value]) => (
                  <div className="about-detail" key={label}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>

              <div className="about__interests">
                <h3 className="about__subhead">Core Interests</h3>
                <div className="interest-grid">
                  <div className="interest-card">
                    <div className="interest-icon" aria-hidden="true">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <polyline points="16 18 22 12 16 6" />
                        <polyline points="8 6 2 12 8 18" />
                      </svg>
                    </div>
                    <div>
                      <h4>Software Development</h4>
                      <p>Writing structured, maintainable logic in C, Python, and Java.</p>
                    </div>
                  </div>

                  <div className="interest-card">
                    <div className="interest-icon" aria-hidden="true">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <rect x="2" y="3" width="20" height="14" rx="2" />
                        <line x1="8" y1="21" x2="16" y2="21" />
                        <line x1="12" y1="17" x2="12" y2="21" />
                      </svg>
                    </div>
                    <div>
                      <h4>Web Development</h4>
                      <p>Crafting responsive, futuristic interfaces backed by DBMS architecture.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
