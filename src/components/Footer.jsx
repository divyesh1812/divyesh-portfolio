import { CONTACT_INFO, NAV_LINKS, PROFILE_INFO } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="brand-bracket">DA</span>
          <span className="brand-text">.</span>
          <p className="footer__role">{PROFILE_INFO.role}</p>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="footer__link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer__social">
          <a href={CONTACT_INFO.github} target="_blank" rel="noreferrer" aria-label="GitHub">GitHub</a>
          <a href={CONTACT_INFO.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">LinkedIn</a>
        </div>

        <button
          type="button"
          className="footer__top-btn"
          onClick={scrollToTop}
          aria-label="Back to top"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </button>
      </div>
      <div className="container footer__bottom">
        <span>© 2026 Divyesh Angane. All Rights Reserved.</span>
      </div>
    </footer>
  );
}
