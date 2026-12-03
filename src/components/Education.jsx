import { EDUCATION } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import TiltCard from './TiltCard';

export default function Education() {
  const [ref, visible] = useReveal();

  const semesters = [
    ['Semester 1', '6.50 SGPA'],
    ['Semester 2', '7.55 SGPA'],
    ['Semester 3', '7.95 SGPA']
  ];

  return (
    <section id="education" className="section">
      <div ref={ref} className={`container reveal ${visible ? 'reveal--visible' : ''}`}>
        <div className="section-header">
          <span className="section-tag">04 // ACADEMIC PATH</span>
          <h2 className="section-title">
            <span className="text-red">Education</span>
          </h2>
          <p className="section-subtitle">
            Building strong computer science and engineering fundamentals.
          </p>
        </div>

        <div className="education__timeline">
          {EDUCATION.map((edu, index) => (
            <TiltCard key={`${edu.degree}-${index}`} className="education-card glass-panel" maxTilt={5}>
              <div className="education-card__marker" aria-hidden="true">
                <span className="marker-node" />
              </div>

              <div className="education-card__content">
                <div className="education-card__top">
                  <span className="edu-status">{edu.status}</span>
                  <span className="edu-period">{edu.period}</span>
                </div>

                <h3 className="edu-degree">{edu.degree}</h3>
                <p className="edu-institution">{edu.institution}</p>
                <p className="edu-desc">{edu.description}</p>
              </div>
            </TiltCard>
          ))}
        </div>

        <h3 className="subsection-title">Semester-wise Academic Performance</h3>
        <div className="semester-progress" aria-label="Semester SGPA progression">
          {semesters.map(([semester, sgpa]) => (
            <div className="semester-card glass-panel" key={semester}>
              <span>{semester}</span>
              <strong>{sgpa}</strong>
            </div>
          ))}
        </div>

        <h3 className="subsection-title">Experience &amp; Activities</h3>
        <div className="activity-grid">
          <div className="activity-card glass-panel">
            <strong>Fresher</strong>
            <p>No prior formal work experience or previous internship experience.</p>
          </div>
          <div className="activity-card glass-panel">
            <strong>College Ideathon</strong>
            <p>Participated with RakshaNet - an AI-powered scam and phishing detector for Hinglish-speaking users.</p>
          </div>
          <div className="activity-card glass-panel">
            <strong>Certification</strong>
            <p>Ideathon Participation Certificate.</p>
          </div>
        </div>

        <h3 className="subsection-title">Languages</h3>
        <div className="language-tags">
          {['English', 'Marathi', 'Hindi'].map((language) => (
            <span className="tech-tag" key={language}>{language}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
