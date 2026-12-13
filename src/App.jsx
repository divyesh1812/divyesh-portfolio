import { useState } from 'react'
import About from './components/About'
import BackToTop from './components/BackToTop'
import Contact from './components/Contact'
import Education from './components/Education'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import ProjectModal from './components/ProjectModal'
import Projects from './components/Projects'
import ResumeModal from './components/ResumeModal'
import ScrollFrameBackground from './components/ScrollFrameBackground'
import Skills from './components/Skills'

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [resumeModalOpen, setResumeModalOpen] = useState(false)

  return (
    <>
      <Loader />
      <ScrollFrameBackground />

      <div className="app-shell">
        <Navbar onResumeClick={() => setResumeModalOpen(true)} />

        <main>
          <Hero onResumeClick={() => setResumeModalOpen(true)} />
          <About />
          <Skills />
          <Projects onSelectProject={setSelectedProject} />
          <Education />
          <Experience />
          <Contact />
        </main>

        <Footer />
      </div>

      <BackToTop />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal
        open={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </>
  )
}
