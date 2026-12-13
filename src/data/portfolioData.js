import portraitPhoto from '../../assets/divyesh.jpeg'
import heroBackgroundVideo from '../../video/Animate_portrait_with_red_smoke_8c5d0637.mp4'

// Load all 30 extracted animation frames in strict numerical order (001 -> 030)
const frameModules = import.meta.glob('../../frames/*.jpg', {
  eager: true,
  query: '?url',
  import: 'default',
})

export const scrollFrames = Object.entries(frameModules)
  .sort(([pathA], [pathB]) => pathA.localeCompare(pathB))
  .map(([, url]) => url)

// Automatically resolves a real resume PDF if copied into the root assets/ folder
const resumeFiles = import.meta.glob('../../assets/*.pdf', {
  eager: true,
  query: '?url',
  import: 'default',
})
const resumeEntries = Object.entries(resumeFiles)
const resolvedResumeUrl = resumeEntries.length > 0 ? resumeEntries[0][1] : null
const resolvedResumeName =
  resumeEntries.length > 0
    ? resumeEntries[0][0].split('/').pop()
    : 'Divyesh_Angane_Resume.pdf'

export const personalInfo = {
  name: 'DIVYESH ANGANE',
  displayName: 'Divyesh Angane',
  monogram: 'DA',
  role: 'Aspiring Software Developer',
  status: 'Computer Engineering Student',
  location: 'Mumbai, Maharashtra, India',
  degree: 'B.Tech Computer Engineering',
  institute: 'Xavier Institute of Engineering',
  expectedGraduation: '2029',
  photo: portraitPhoto,
  photoAlt: 'Portrait of Divyesh Angane',
  heroVideo: heroBackgroundVideo,
  intro:
    'Computer Engineering student building practical software and strengthening foundations in programming and databases.',
  email: 'divyeshangane1812@gmail.com',
  github: 'https://github.com/divyesh1812',
  linkedin: 'https://linkedin.com/in/divyesh-angane-85458a3b9',
  resumeUrl: resolvedResumeUrl,
  resumeFileName: resolvedResumeName,
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'skills', label: 'Technical Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications & Activities' },
  { id: 'contact', label: 'Contact' },
]

export const aboutHighlights = [
  {
    title: 'Computer Engineering Foundation',
    description:
      'Pursuing B.Tech Computer Engineering at Xavier Institute of Engineering, Mumbai, strengthening core logic and software design fundamentals.',
  },
  {
    title: 'Academic Software Projects',
    description:
      'Translating programming concepts into practical desktop, database-backed, and mathematical applications.',
  },
  {
    title: 'Databases & Web Technologies',
    description:
      'Working with relational database design in MySQL alongside structured front-end development in HTML and CSS.',
  },
  {
    title: 'Practical Problem-Solving',
    description:
      'Continuously learning through hands-on experimentation, collaborative ideation, and building clean, maintainable code.',
  },
]

export const skillCategories = [
  {
    category: 'Programming Languages',
    items: ['Java', 'Python', 'C'],
  },
  {
    category: 'Web Technologies',
    items: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    category: 'Database',
    items: ['MySQL'],
  },
  {
    category: 'Core Concepts',
    items: ['Object-Oriented Programming (OOP)', 'Database Management Systems (DBMS)'],
  },
  {
    category: 'Tools',
    items: ['Visual Studio Code', 'Git', 'GitHub'],
  },
  {
    category: 'Currently Learning',
    items: ['React.js', 'Advanced JavaScript concepts'],
  },
]

export const projects = [
  {
    id: 'rentmate',
    title: 'RentMate',
    subtitle: 'Smart Local Item Rental System',
    category: 'Database-Driven Desktop Application',
    shortDescription:
      'A database-driven rental management application connecting item owners and customers.',
    overview:
      'Built to streamline local item rentals through structured database workflows, role-based administration, rental tracking, and integrated wallet management.',
    features: [
      'Item listings',
      'Product categories',
      'Admin approval',
      'Rental requests',
      'Rental tracking',
      'Wallet management',
    ],
    technologies: ['Java', 'Java Swing', 'JDBC', 'MySQL', 'XAMPP'],
    accentTheme: 'rentmate',
    isConcept: false,
  },
  {
    id: '4bytegames',
    title: '4ByteGames',
    subtitle: 'Gaming Hub',
    category: 'GUI Desktop Application',
    shortDescription:
      'A GUI-based gaming application featuring four interactive games.',
    overview:
      'A Python desktop hub combining four interactive games inside a single Tkinter interface driven by clean game logic and randomization.',
    features: [
      'Interactive gaming interface',
      'Game logic',
      'Randomization',
      'User interaction',
    ],
    technologies: ['Python', 'Tkinter'],
    accentTheme: 'fourbyte',
    isConcept: false,
  },
  {
    id: 'advanced-calculator',
    title: 'Advanced Calculator',
    subtitle: 'Multi-Operation Mathematical Tool',
    category: 'C Programming Project',
    shortDescription:
      'A programming project that implements an advanced calculator with multiple mathematical operations.',
    overview:
      'Structured in C to perform arithmetic, power calculations, factorials, and trigonometric operations reliably.',
    features: [
      'Arithmetic operations',
      'Power calculations',
      'Factorial',
      'Trigonometric operations',
    ],
    technologies: ['C'],
    accentTheme: 'calculator',
    isConcept: false,
  },
  {
    id: 'rakshanet',
    title: 'RakshaNet',
    subtitle: 'AI-Powered Scam & Phishing Detector (Ideathon Concept)',
    category: 'Ideathon Concept',
    shortDescription:
      'A proposed solution to identify scam and phishing messages in Hinglish and regional languages.',
    overview:
      'Conceptualized for the college ideathon to address digital payment safety in Hinglish and regional-language messaging, presented strictly as an ideathon concept rather than a production AI system.',
    features: [
      'Fake KYC alerts',
      'OTP scams',
      'Suspicious payment links',
      'Digital payment safety',
    ],
    technologies: ['Ideathon Concept', 'Hinglish & Regional Analysis', 'Digital Safety'],
    accentTheme: 'rakshanet',
    isConcept: true,
  },
]

export const education = {
  degree: 'B.Tech Computer Engineering',
  institute: 'Xavier Institute of Engineering, Mumbai',
  period: '2025–Present',
  expectedGraduation: 'Expected graduation: 2029',
}
