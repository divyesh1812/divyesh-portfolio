export const PROFILE_INFO = {
  name: 'Divyesh Angane',
  role: 'Computer Engineering Student',
  typingRoles: [
    'Computer Engineering Student',
    'Aspiring Software Developer',
    'Java | Python | C',
    'Web Development'
  ],
  tagline: 'Building skills. Creating solutions.',
  interests: ['Programming', 'Software Development', 'Web Development', 'Databases'],
  aboutParagraphs: [
    'Motivated Computer Engineering student seeking an internship opportunity to enhance technical skills, gain practical experience, work on real-world projects, and improve programming and problem-solving abilities.',
    'I am interested in programming, software development, databases, and learning new technologies while building practical applications with clear logic and useful user experiences.'
  ]
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' }
];

export const SKILLS = [
  { name: 'C', category: 'Programming', tag: 'Beginner', description: 'Foundational procedural programming and programming logic.' },
  { name: 'Python', category: 'Programming', tag: 'Beginner', description: 'Scripting, application logic, and GUI development.' },
  { name: 'Java', category: 'Programming', tag: 'Beginner', description: 'Object-oriented programming and desktop application development.' },
  { name: 'MySQL', category: 'Database', tag: 'Beginner', description: 'Basic relational database design and SQL queries.' },
  { name: 'HTML', category: 'Web', tag: 'Beginner', description: 'Semantic structure for responsive web pages.' },
  { name: 'CSS', category: 'Web', tag: 'Beginner', description: 'Responsive layouts and polished interface styling.' },
  { name: 'Object-Oriented Programming', category: 'Core Concepts', tag: 'Beginner', description: 'Basic classes, objects, inheritance, and encapsulation concepts.' },
  { name: 'Basic DBMS', category: 'Core Concepts', tag: 'Beginner', description: 'Foundational tables, relationships, keys, and database concepts.' }
];

export const PROJECTS = [
  {
    id: 'rentmate',
    title: 'RentMate - Smart Local Item Rental System',
    subtitle: 'Database-Driven Rental Management',
    featured: true,
    status: 'Featured Project',
    description:
      'Developed a database-driven rental management system connecting customers and item owners. Includes product listings, admin approval, rental requests, tracking and wallet management.',
    highlights: [
      'Product listings and admin approval workflow',
      'Rental requests, tracking and wallet management',
      'Customer and item-owner account structure',
      'MySQL-backed data management'
    ],
    tags: ['Java', 'Java Swing', 'JDBC', 'MySQL', 'XAMPP Server'],
    repoUrl: '',
    liveUrl: ''
  },
  {
    id: '4bytegames',
    title: '4ByteGames - Gaming Hub',
    subtitle: 'GUI-Based Gaming Application',
    featured: true,
    status: 'Featured Project',
    description: 'Created a GUI-based gaming application featuring four interactive games. Implemented game logic, randomization and user interaction.',
    highlights: ['Four interactive game modes', 'Game logic and randomized outcomes', 'Desktop GUI with Tkinter', 'Responsive user interaction'],
    tags: ['Python', 'Tkinter'],
    repoUrl: '',
    liveUrl: ''
  },
  {
    id: 'calculator',
    title: 'Advanced Calculator',
    subtitle: 'C Programming Application',
    featured: true,
    status: 'Featured Project',
    description: 'Developed a calculator supporting arithmetic, power, factorial and trigonometric operations.',
    highlights: ['Arithmetic and power operations', 'Factorial calculation', 'Trigonometric operations', 'Console-based C application'],
    tags: ['C Programming'],
    repoUrl: '',
    liveUrl: ''
  },
  {
    id: 'rakshanet',
    title: 'RakshaNet - AI-Powered Scam & Phishing Detector',
    subtitle: 'Ideathon Project',
    featured: true,
    status: 'Ideathon Project',
    description: 'Proposed an AI-powered solution to detect scam and phishing messages in Hinglish and regional languages. Focused on identifying fake KYC alerts, OTP scams and suspicious payment links to improve digital payment safety and protect users from online fraud.',
    highlights: ['Hinglish and regional-language awareness', 'Detection of fake KYC and OTP scams', 'Suspicious payment link identification', 'Digital payment safety concept'],
    tags: ['AI Concept', 'Scam Detection', 'Digital Safety'],
    repoUrl: '',
    liveUrl: ''
  }
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Engineering (B.E.)',
    status: 'Currently Pursuing',
    institution: 'Xavier Institute of Engineering, Mumbai',
    period: '2025 - Present',
    description: 'Computer Engineering studies with a growing foundation in C, Python, Java, web technologies, databases and software development.'
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    status: 'Completed',
    institution: 'D.G. Ruparel College of Arts, Science and Commerce',
    period: '2025',
    description: 'Percentage: 57%'
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    status: 'Completed',
    institution: 'Secondary Education',
    period: '2023',
    description: 'Percentage: 82%'
  }
];

export const CONTACT_INFO = {
  name: 'Divyesh Angane',
  phone: '9321130264',
  email: 'divyeshangane1812@gmail.com',
  github: 'https://github.com/divyesh1812',
  linkedin: 'https://linkedin.com/in/divyesh-angane-85458a3b9',
  location: 'Mumbai, Maharashtra, India'
};
