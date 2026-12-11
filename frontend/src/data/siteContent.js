export const navigationLinks = [
  { label: 'About tutor', href: '#about' },
  { label: 'Subjects', href: '#subjects' },
  { label: 'Curricula', href: '#curricula' },
  { label: 'Lessons', href: '#lessons' },
  { label: 'Methodology', href: '#methodology' },
]

export const subjectOptions = [
  'Mathematics (Core / Extended)',
  'Pre-Calculus, Calculus & Statistics',
  'Physics',
  'Chemistry',
  'Computer Science / Logic',
  'General / Combined Science',
  'Other',
]

export const curriculumOptions = [
  'Middle school',
  'High school',
  'IGCSE',
  'International Baccalaureate (IB)',
  'A-Level',
  'AP',
  'Common Core',
  'University',
  'Other',
]

export const subjectFilters = [
  'All subjects',
  'Mathematics',
  'Physical & General Sciences',
  'Computer Science & Logic',
]

export const subjectModules = [
  {
    id: 'algebra-geometry',
    category: 'Mathematics',
    label: 'Mathematics',
    icon: 'ƒ',
    tone: 'indigo',
    title: 'Algebra, Geometry & Trigonometry',
    description:
      'Build confidence with equations, shapes, graphs, and relationships.',
    topics: [
      'Linear, quadratic & polynomial equations',
      'Coordinate geometry and proofs',
      'Trigonometric identities and applications',
    ],
  },
  {
    id: 'calculus-statistics',
    category: 'Mathematics',
    label: 'Advanced mathematics',
    icon: '↗',
    tone: 'indigo',
    title: 'Pre-Calculus, Calculus & Statistics',
    description:
      'Explore functions, change, integration, and the meaning of data.',
    topics: [
      'Functions, limits and rates of change',
      'Differentiation and integration',
      'Probability and data foundations',
    ],
  },
  {
    id: 'physics',
    category: 'Physical & General Sciences',
    label: 'Science',
    icon: '⚛',
    tone: 'sky',
    title: 'Physics: Core Concepts',
    description:
      'Connect mathematical models with the physical world around us.',
    topics: [
      'Motion, forces and energy',
      'Waves, optics and sound',
      'Electricity and magnetism foundations',
    ],
  },
  {
    id: 'chemistry',
    category: 'Physical & General Sciences',
    label: 'Science',
    icon: '⚗',
    tone: 'emerald',
    title: 'Chemistry & Quantitative Reactions',
    description:
      'Make sense of matter, chemical patterns, and reaction calculations.',
    topics: [
      'Atomic structure and periodic patterns',
      'Bonding, formulae and stoichiometry',
      'Reactions, acids and bases',
    ],
  },
  {
    id: 'general-science',
    category: 'Physical & General Sciences',
    label: 'Foundations',
    icon: '◉',
    tone: 'emerald',
    title: 'Middle School & General Science',
    description:
      'Strengthen the core ideas and study skills that support science learning.',
    topics: [
      'Scientific method and investigation',
      'Core life, earth and physical science ideas',
      'Reading data and explaining observations',
    ],
  },
  {
    id: 'computer-science',
    category: 'Computer Science & Logic',
    label: 'Computer science',
    icon: '</>',
    tone: 'violet',
    title: 'Computer Science & Logical Thinking',
    description:
      'Explore structured problem-solving and foundational computing concepts.',
    topics: [
      'Algorithms and step-by-step reasoning',
      'Breaking problems into smaller parts',
      'Foundations of programming logic',
    ],
  },
]

export const curriculumCards = [
  {
    number: '01',
    title: 'Your syllabus',
    description:
      'Bring the course outline or topics you are currently studying.',
  },
  {
    number: '02',
    title: 'Your next goal',
    description:
      'Prepare for a test, work through a difficult unit, or strengthen the basics.',
  },
  {
    number: '03',
    title: 'A clear plan',
    description:
      'We can shape sessions around your level, schedule, and learning priorities.',
  },
]

export const teachingFeatures = [
  {
    icon: 'layers',
    title: 'First-principles breakdown',
    description:
      'Build understanding from the basics, so formulas make sense before you apply them.',
    tone: 'indigo',
  },
  {
    icon: 'bug',
    title: 'Find the missing step',
    description:
      'Work through a solution carefully to spot where a concept or calculation went off track.',
    tone: 'sky',
  },
  {
    icon: 'globe',
    title: 'International learners',
    description:
      'Online lessons can be planned around your learning level and local time zone.',
    tone: 'emerald',
  },
  {
    icon: 'award',
    title: 'Practice with purpose',
    description:
      'Use focused questions to reinforce the ideas you are learning and build confidence.',
    tone: 'amber',
  },
]

export const pedagogyFeatures = [
  {
    icon: 'board',
    title: 'Interactive worked examples',
    description:
      'Follow equations, diagrams, and each solution step together during an online lesson.',
    tone: 'indigo',
  },
  {
    icon: 'graph',
    title: 'Visualise graphs and science',
    description:
      'Use clear visuals to explore relationships, patterns, and scientific ideas.',
    tone: 'sky',
  },
  {
    icon: 'code',
    title: 'Computational intuition',
    description:
      'Apply logical, step-by-step thinking to make complex problems easier to reason about.',
    tone: 'emerald',
  },
  {
    icon: 'progress',
    title: 'Goal-based progress',
    description:
      'Set a learning focus, check what is understood, and decide what to practise next.',
    tone: 'amber',
  },
  {
    icon: 'exam',
    title: 'Exam preparation',
    description:
      'Practise relevant questions and build clear, complete solution methods.',
    tone: 'violet',
  },
  {
    icon: 'clock',
    title: 'International scheduling',
    description:
      'Share your time zone and preferred availability to plan a suitable session time.',
    tone: 'slate',
  },
]

export const subjectCards = [
  {
    number: '01',
    title: 'Mathematics',
    description:
      'Work through concepts, questions, and problem-solving at your current level.',
  },
  {
    number: '02',
    title: 'Science',
    description:
      'Explore the science topics you are studying and get help with the parts that feel difficult.',
  },
  {
    number: '03',
    title: 'Your learning goals',
    description:
      'Prepare for a topic, strengthen foundations, or bring questions from your coursework.',
  },
]

export const lessonSteps = [
  {
    title: 'Build intuition',
    description:
      'Start with the idea behind a formula using clear examples and visual explanations.',
  },
  {
    title: 'Reason step by step',
    description:
      'Break challenging problems into manageable steps and understand why each one works.',
  },
  {
    title: 'Practice with purpose',
    description:
      'Apply what you have learned to new questions and identify what to revisit next.',
  },
]

export const lessonPreviewItems = [
  {
    number: '01',
    title: 'Visual intuition',
    description: 'Connect an equation to a picture or real example.',
    accent: 'bg-indigo-400',
  },
  {
    number: '02',
    title: 'Step-by-step logic',
    description: 'See how each part of the solution fits together.',
    accent: 'bg-sky-400',
  },
  {
    number: '03',
    title: 'Practice & review',
    description: 'Use fresh questions to strengthen understanding.',
    accent: 'bg-emerald-400',
  },
]
