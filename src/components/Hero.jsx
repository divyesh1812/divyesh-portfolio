import { useRef } from 'react'
import {
  ArrowDownRight,
  GraduationCap,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react'
import { personalInfo } from '../data/portfolioData'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import ResumeButton from './ResumeButton'

export default function Hero({ onResumeClick }) {
  const stageRef = useRef(null)

  const handlePointerMove = (event) => {
    const stage = stageRef.current
    if (!stage) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const rect = stage.getBoundingClientRect()
    const xRatio = (event.clientX - rect.left) / rect.width - 0.5
    const yRatio = (event.clientY - rect.top) / rect.height - 0.5

    stage.style.setProperty('--rx', `${(-yRatio * 10).toFixed(2)}deg`)
    stage.style.setProperty('--ry', `${(xRatio * 12).toFixed(2)}deg`)
    stage.style.setProperty('--px', `${(xRatio * 16).toFixed(2)}px`)
    stage.style.setProperty('--py', `${(yRatio * 16).toFixed(2)}px`)
  }

  const handlePointerLeave = () => {
    const stage = stageRef.current
    if (!stage) return
    stage.style.setProperty('--rx', '0deg')
    stage.style.setProperty('--ry', '0deg')
    stage.style.setProperty('--px', '0px')
    stage.style.setProperty('--py', '0px')
  }

  return (
    <section id="home" className="hero">
      <div className="hero-video-layer" aria-hidden="true">
        <div className="hero-video-frame">
          <video
            className="hero-video"
            src={personalInfo.heroVideo}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
        </div>
        <div className="hero-video-scrim" />
      </div>

      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            <span>{personalInfo.degree}</span>
          </div>

          <h1 className="hero-title">
            DIVYESH
            <span className="hero-title-accent">ANGANE</span>
          </h1>

          <div className="hero-roles">
            <span>{personalInfo.role}</span>
            <span className="hero-role-divider" aria-hidden="true" />
            <span className="hero-role-muted">{personalInfo.status}</span>
          </div>

          <p className="hero-summary">{personalInfo.intro}</p>

          <div className="hero-meta-row">
            <span className="hero-meta-item">
              <MapPin size={16} aria-hidden="true" />
              <span>{personalInfo.location}</span>
            </span>
            <span className="hero-meta-item">
              <GraduationCap size={16} aria-hidden="true" />
              <span>
                {personalInfo.institute} · Class of{' '}
                {personalInfo.expectedGraduation}
              </span>
            </span>
          </div>

          <div className="hero-cta-group">
            <a href="#projects" className="btn btn-primary">
              <span>Explore My Work</span>
              <ArrowDownRight size={18} aria-hidden="true" />
            </a>

            <a href="#contact" className="btn btn-secondary">
              <Mail size={17} aria-hidden="true" />
              <span>Get In Touch</span>
            </a>

            <ResumeButton
              className="btn btn-ghost"
              iconSize={17}
              onMissingResume={onResumeClick}
            />
          </div>

          <div className="hero-social-row">
            <span className="hero-social-label">Profiles</span>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
            >
              <GitHubIcon size={16} />
              <span>GitHub</span>
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
            >
              <LinkedInIcon size={16} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="portrait-stage-wrap">
          <div
            ref={stageRef}
            className="portrait-stage"
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
          >
            <div className="portrait-backdrop-glow" aria-hidden="true" />
            <div className="portrait-orbit-ring" aria-hidden="true" />

            <div className="portrait-depth-badge">
              <Sparkles size={14} aria-hidden="true" />
              <span>B.Tech · Class of {personalInfo.expectedGraduation}</span>
            </div>

            <div className="portrait-frame">
              <img
                src={personalInfo.photo}
                alt={personalInfo.photoAlt}
                className="portrait-image"
                loading="eager"
              />
            </div>

            <div className="portrait-caption-bar">
              <div>
                <span className="portrait-caption-title">
                  {personalInfo.displayName}
                </span>
                <span className="portrait-caption-sub">
                  {personalInfo.institute}
                </span>
              </div>
              <span className="hero-eyebrow-dot" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
