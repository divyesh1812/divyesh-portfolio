import { useState } from 'react';
import { SKILLS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import TiltCard from './TiltCard';

const CATEGORIES = ['All', 'Programming', 'Web', 'Database', 'Core Concepts'];

function SkillIcon({ name }) {
  switch (name) {
    case 'C':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M16.5 7.5a6.5 6.5 0 1 0 0 9" strokeLinecap="round" />
          <polygon points="12 2 21 7 21 17 12 22 3 17 3 7" opacity="0.35" />
        </svg>
      );
    case 'Python':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 3c-3.2 0-3 1.4-3 1.4V7h6v1H7.5S5 7.7 5 11.5s2.2 3.7 2.2 3.7H9v-2s-.1-2.2 2.2-2.2h3.6S17 11 17 8.5V5.2S17.3 3 12 3Z" />
          <path d="M12 21c3.2 0 3-1.4 3-1.4V17H9v-1h7.5s2.5.3 2.5-3.5-2.2-3.7-2.2-3.7H15v2s.1 2.2-2.2 2.2H9.2S7 13 7 15.5v3.3S6.7 21 12 21Z" />
        </svg>
      );
    case 'Java':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M6 12h10v4a5 5 0 0 1-10 0v-4Z" />
          <path d="M16 13h2a2 2 0 0 1 0 4h-2" />
          <path d="M9 5c0 1.5 1.5 2 1.5 3.5" strokeLinecap="round" />
          <path d="M13 4c0 1.5 1.5 2 1.5 3.5" strokeLinecap="round" />
          <line x1="5" y1="21" x2="17" y2="21" strokeLinecap="round" />
        </svg>
      );
    case 'HTML':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 3l1.5 16L12 21l6.5-2L20 3H4Z" />
          <path d="M8 8h8l-.5 4H9l.3 3 2.7.8 2.7-.8.2-1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'CSS':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 3l1.5 16L12 21l6.5-2L20 3H4Z" />
          <path d="M8 8h8l-.5 3.5h-5.5l.2 2.5 1.8.6 1.8-.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <ellipse cx="12" cy="6" rx="8" ry="3" />
          <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" />
          <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
        </svg>
      );
  }
}

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [ref, visible] = useReveal();

  const filteredSkills =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="section">
      <div ref={ref} className={`container reveal ${visible ? 'reveal--visible' : ''}`}>
        <div className="section-header">
          <span className="section-tag">02 // TECHNICAL ARSENAL</span>
          <h2 className="section-title">
            Core <span className="text-red">Skills</span> &amp; Technologies
          </h2>
          <p className="section-subtitle">
            Programming languages, web technologies, and database fundamentals I work with.
          </p>
        </div>

        <div className="skills__filters" role="tablist" aria-label="Filter skills by category">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`filter-btn ${selectedCategory === category ? 'filter-btn--active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="skills__grid">
          {filteredSkills.map((skill, index) => (
            <TiltCard key={skill.name} className="skill-card glass-panel" maxTilt={9}>
              <div className="skill-card__glow" aria-hidden="true" />
              <div className="skill-card__top">
                <div className="skill-card__icon" aria-hidden="true">
                  <SkillIcon name={skill.name} />
                </div>
                <span className="skill-card__index">0{index + 1}</span>
              </div>
              <div className="skill-card__meta">
                <span className="skill-card__category">{skill.category}</span>
                <span className="skill-card__tag">{skill.tag}</span>
              </div>
              <h3 className="skill-card__title">{skill.name}</h3>
              <p className="skill-card__desc">{skill.description}</p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
