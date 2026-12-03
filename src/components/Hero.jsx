import { useEffect, useState } from 'react';
import { PROFILE_INFO } from '../data/portfolioData';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = PROFILE_INFO.typingRoles[roleIndex];
    const speed = isDeleting ? 35 : 65;

    const timer = setTimeout(() => {
      if (!isDeleting && displayedText.length < currentRole.length) {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
      } else if (!isDeleting && displayedText.length === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && displayedText.length > 0) {
        setDisplayedText(currentRole.slice(0, displayedText.length - 1));
      } else if (isDeleting && displayedText.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % PROFILE_INFO.typingRoles.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex]);

  return (
    <section id="home" className="hero section">
      <div className="container hero__container">
        <div className="hero__content">
          <div className="hero__status">
            <span className="status-dot" aria-hidden="true" />
            <span>COMPUTER ENGINEERING STUDENT</span>
          </div>

          <h1 className="hero__title">
            HELLO, I&apos;M <br />
            <span className="hero__name-glow">{PROFILE_INFO.name}</span>
          </h1>

          <div className="hero__typing" aria-live="polite">
            <span className="typing-prefix">&gt;_</span>
            <span className="typing-text">{displayedText}</span>
            <span className="typing-cursor" aria-hidden="true">|</span>
          </div>

          <p className="hero__tagline">{PROFILE_INFO.tagline}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              <span>Explore Projects</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#contact" className="btn btn--outline">
              <span>Contact Me</span>
            </a>
          </div>

          <div className="hero__code-snippet" aria-label="Developer profile code block">
            <div className="code-header">
              <span className="code-dot code-dot--red" />
              <span className="code-dot code-dot--dim" />
              <span className="code-dot code-dot--dim" />
              <span className="code-filename">developer.profile.js</span>
            </div>
            <pre className="code-body">
              <code>
                <span className="tok-kw">const</span>{' '}
                <span className="tok-var">developer</span> = {'{\n'}
                {'  '}name: <span className="tok-str">&quot;Divyesh Angane&quot;</span>,{'\n'}
                {'  '}role: <span className="tok-str">&quot;Computer Engineering Student&quot;</span>,{'\n'}
                {'  '}stack: [<span className="tok-str">&quot;C&quot;</span>,{' '}
                <span className="tok-str">&quot;Python&quot;</span>,{' '}
                <span className="tok-str">&quot;Java&quot;</span>,{' '}
                <span className="tok-str">&quot;HTML&quot;</span>,{' '}
                <span className="tok-str">&quot;CSS&quot;</span>,{' '}
                <span className="tok-str">&quot;DBMS&quot;</span>],{'\n'}
                {'  '}focus: [<span className="tok-str">&quot;Software Dev&quot;</span>,{' '}
                <span className="tok-str">&quot;Web Dev&quot;</span>]{'\n'}
                {'}'};
              </code>
            </pre>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-indicator" aria-label="Scroll to About section">
        <span className="scroll-indicator__mouse">
          <span className="scroll-indicator__wheel" />
        </span>
        <span className="scroll-indicator__label">SCROLL</span>
      </a>
    </section>
  );
}
