import { useState } from 'react';
import { CONTACT_INFO } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [ref, visible] = useReveal();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setSubmitted(false);
  };

  return (
    <section id="contact" className="section">
      <div ref={ref} className={`container reveal ${visible ? 'reveal--visible' : ''}`}>
        <div className="section-header">
          <span className="section-tag">05 // CONNECT</span>
          <h2 className="section-title">
            Get In <span className="text-red">Touch</span>
          </h2>
          <p className="section-subtitle">
            Interested in collaborating on Software Development or Web Development projects? Send a message.
          </p>
        </div>

        <div className="contact__grid">
          {/* Contact Details */}
          <div className="contact__info glass-panel">
            <h3 className="contact__heading">Direct Channels</h3>
            <p className="contact__subtext">
              Open to internship opportunities, academic collaborations, and software/web development discussions.
            </p>

            <div className="contact__cards">
              <a href={`mailto:${CONTACT_INFO.email}`} className="contact-item">
                <div className="contact-item__icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </div>
                <div>
                  <span className="contact-item__label">Email</span>
                  <span className="contact-item__value">{CONTACT_INFO.email}</span>
                </div>
              </a>

              <a
                href={CONTACT_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <div className="contact-item__icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                </div>
                <div>
                  <span className="contact-item__label">GitHub</span>
                  <span className="contact-item__value">Connect on GitHub</span>
                </div>
              </a>

              <a href={`tel:+91${CONTACT_INFO.phone}`} className="contact-item">
                <div className="contact-item__icon" aria-hidden="true">☎</div>
                <div>
                  <span className="contact-item__label">Phone</span>
                  <span className="contact-item__value">{CONTACT_INFO.phone}</span>
                </div>
              </a>

              <div className="contact-item">
                <div className="contact-item__icon" aria-hidden="true">●</div>
                <div>
                  <span className="contact-item__label">Location</span>
                  <span className="contact-item__value">{CONTACT_INFO.location}</span>
                </div>
              </div>

              <a
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <div className="contact-item__icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </div>
                <div>
                  <span className="contact-item__label">LinkedIn</span>
                  <span className="contact-item__value">Connect on LinkedIn</span>
                </div>
              </a>
            </div>
          </div>

          {/* Interactive Message Form */}
          <div className="contact__form-wrap glass-panel">
            {submitted ? (
              <div className="contact__success">
                <div className="success-icon" aria-hidden="true">✓</div>
                <h3>Message Ready!</h3>
                <p>
                  Thanks, <strong>{formData.name}</strong>. Your message has been prepared. You can also send it directly via your email client.
                </p>
                <div className="success-actions">
                  <a
                    href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                      formData.subject || 'Portfolio Inquiry'
                    )}&body=${encodeURIComponent(
                      `From: ${formData.name} (${formData.email})\n\n${formData.message}`
                    )}`}
                    className="btn btn--primary btn--sm"
                  >
                    Open Email Client
                  </a>
                  <button type="button" className="btn btn--outline btn--sm" onClick={handleReset}>
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit}>
                <p className="form-demo-note">
                  Frontend demo only — submitting prepares an email; no message is stored or sent by this website.
                </p>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="contact-name">Your Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-email">Email Address</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    placeholder="Project collaboration / inquiry"
                    value={formData.subject}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="4"
                    required
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="btn btn--primary btn--full">
                  <span>Transmit Message</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
