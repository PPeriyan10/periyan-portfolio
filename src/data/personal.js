// ============================================================================
// EDITABLE PERSONAL PROFILE & PORTFOLIO METADATA
// Replace any placeholder values (marked with TODO / editable notes) with
// your verified personal links, contact details, and academic dates.
// ============================================================================

export const personalInfo = {
  brandTitle: 'UNLOCK MY INTELLIGENCE – PERIYAN P',
  introQuote: "Every Mind Has A Door. Let's Unlock Mine.",
  name: 'PERIYAN P',
  roleLine: 'Aspiring Data Scientist | AI & ML Enthusiast',
  headline: 'Turning Data Into Intelligence. Building Ideas Into Reality.',
  shortIntro:
    'MCA student passionate about Data Science, Artificial Intelligence, Machine Learning and building intelligent real-world solutions.',
  location: 'Kallakurichi, Tamil Nadu, India',
  availabilityStatus: 'Open to Data Science, AI & ML Internships / Roles', // Editable

  // Assets inside /public/assets/
  profileImage: '/assets/profile.jpg',
  resumeUrl: '/assets/resume.pdf',
  resumeFileName: 'Periyan_P_Resume.pdf',

  // Contact & Professional Links
  email: 'periyan.contact@example.com', // TODO: Replace with your real email
  githubUrl: 'https://github.com/PPeriyan10',
  githubHandle: '@PPeriyan10',
  linkedinUrl: 'https://www.linkedin.com/in/mrperiyan/',
  linkedinHandle: 'in/mrperiyan',
  naukriUrl: '', // TODO: Add your Naukri profile URL when ready
  naukriHandle: 'Naukri Profile Placeholder (Add URL)',

  // Floating Hero Cards (strictly factual — no fabricated metrics)
  floatingStats: [
    {
      id: 'degree',
      label: 'Current Degree',
      value: 'MCA (2025–2027)',
      subtext: 'EVR Thanthai Periyar Govt. College',
      accent: 'electric',
      // Parallax speed & direction multipliers
      speedX: 24,
      speedY: 18,
    },
    {
      id: 'focus',
      label: 'Career Direction',
      value: 'Data Science & AI',
      subtext: 'Python • ML • Analytics',
      accent: 'violet',
      speedX: -28,
      speedY: 22,
    },
    {
      id: 'projects',
      label: 'Featured Builds',
      value: '4 Projects',
      subtext: 'Hiring AI • Attendance • Retail ML • Aquarium',
      accent: 'gold',
      speedX: 20,
      speedY: -24,
    },
    {
      id: 'internship',
      label: 'UG Foundation',
      value: 'B.Sc. CS (7.3)',
      subtext: 'Arignar Anna Govt. College',
      accent: 'electric',
      speedX: -22,
      speedY: -16,
    },
  ],

  // About Section (Editable)
  about: {
    personalIntro:
      'I am Periyan P, an MCA student based in Kallakurichi, Tamil Nadu, India, with a B.Sc. in Computer Science. My journey in computing grew from writing foundational programs to designing data-driven and web-based systems that solve practical academic and real-world problems.',
    educationalBackground:
      'Having completed my B.Sc. in Computer Science (CGPA: 7.3/10) at Arignar Anna Government Arts & Science College and currently pursuing my MCA at EVR Thanthai Periyar Government Arts & Science College, Tiruchirappalli, I combine computer science fundamentals with Python, SQL, Data Science, and web development.',
    careerObjective:
      'To grow as an aspiring Data Scientist and AI & ML Engineer where I can apply statistical analysis, machine learning fundamentals, and full-stack Python skills to build reliable, intelligent software solutions.',
    interests: [
      'Data Science, Exploratory Analysis & Power BI Dashboards',
      'Machine Learning Fundamentals & Predictive Modeling',
      'Artificial Intelligence & Intelligent Automation Workflows',
      'Full-Stack Web Systems with Python, Flask, React & SQL',
    ],
  },

  // Education Section
  education: [
    {
      id: 'mca',
      degree: 'Master of Computer Applications (MCA)',
      institution: 'EVR Thanthai Periyar Government Arts & Science College, Tiruchirappalli',
      period: '2025–2027',
      status: 'Pursuing',
      scoreLabel: 'Status: Pursuing',
      highlights: [
        'Specializing in Data Science, Artificial Intelligence, and Machine Learning.',
        'Building applied projects spanning recruitment automation, student analytics, retail ML, and management systems.',
        'Core focus on Python, SQL, Machine Learning fundamentals, and modern web technologies.',
      ],
    },
    {
      id: 'bsc',
      degree: 'B.Sc. Computer Science',
      institution: 'Arignar Anna Government Arts & Science College',
      period: '2022–2025',
      status: 'Completed',
      scoreLabel: 'CGPA: 7.3/10',
      highlights: [
        'Built strong foundations in Computer Science, Programming, Database Systems, and Mathematics.',
        'Developed foundational engineering skills across Python, SQL, HTML, CSS, and JavaScript.',
      ],
    },
  ],

  // Closing Message
  closingMessage:
    'Thank you for unlocking my portfolio. If you are looking for a dedicated MCA Data Science & AI builder ready to learn, collaborate, and ship meaningful solutions, let us connect.',
};
