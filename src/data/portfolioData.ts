export interface Entry {
  heading:   string
  subtitle?: string     // e.g. issuer and date, shown under the heading
  body:      string     // summary paragraph shown in the detail area
  details?:  string[]   // bullet points
  images?:   string[]   // e.g. '/images/cert-a.jpg'
  link?:     string     // e.g. a credential or repo URL
}

export interface PortfolioItem {
  id:       string
  label:    string
  category: 'projects' | 'experience' | 'education'
  angle:    number
  summary:  string
  entries:  Entry[]
  images:   string[]
}

export interface CategoryLabel {
  id:    string
  label: string
  angle: number
}

export const CATEGORY_LABELS: CategoryLabel[] = [
  { id: 'cat-projects',   label: 'Projects',   angle: 320 },
  { id: 'cat-experience', label: 'Experience', angle: 160 },
  { id: 'cat-education',  label: 'Education',  angle: 50  },
]
//List of each dot's stuff
export const ORBIT_ITEMS: PortfolioItem[] = [
  // ───────── PROJECTS ─────────
  {
    id: 'proj-1', label: 'This Portfolio', category: 'projects', angle: 300,
    summary: 'The interactive orbital menu you are using right now.',
    entries: [
      {
        heading: 'Orbital menu',
        subtitle: 'React · TypeScript · GSAP',
        body: 'A portfolio navigation inspired by the original Xbox dashboard. Points orbit a glowing sphere, and selecting one rotates it to the left before opening its details.',
        details: [
          'Position maths built on polar coordinates',
          'GSAP drives the rotation and panel transitions',
          'Content comes from a single typed data file',
        ],
      },
    ],
    images: [],
  },
  {
    id: 'proj-2', label: 'Game Jams', category: 'projects', angle: 320,
    summary: 'Game development events and community game projects.',
    entries: [
      {
        heading: 'Hawktober Game Jams',
        body: 'Took part in game jam events, building games to a tight deadline and theme.',
      },
      {
        heading: 'Playtesting & volunteering',
        body: 'Play tested and volunteered on a friend\'s game project, including level work and feedback on the player experience.',
      },
    ],
    images: [],
  },
  {
    id: 'proj-3', label: 'Competitions', category: 'projects', angle: 340,
    summary: 'Competitive programming, security challenges and writing.',
    entries: [
      {
        heading: 'CodeChef competitions',
        body: 'Participated in competitive programming contests, solving algorithmic problems under time pressure.',
      },
      {
        heading: 'TryHackMe CTF events',
        body: 'Took part in capture-the-flag security events, working through hands-on challenges.',
      },
      {
        heading: 'Computer Science articles',
        body: 'Wrote articles on computer science topics.',
      },
    ],
    images: [],
  },

  // ───────── EXPERIENCE ─────────
  {
    id: 'exp-1', label: 'Virtual Experience', category: 'experience', angle: 140,
    summary: 'Industry work experience programmes in data, engineering and marketing.',
    entries: [
      {
        heading: 'Data Analyst',
        subtitle: 'Practera, for Nip in the Bud · Oct 2025',
        body: 'Carried out market and audience analysis for the charity Nip in the Bud, evaluating e-training opportunities for teachers supporting students with SEND.',
        details: [
          'Analysed quantitative and qualitative datasets to find barriers and trends in teacher development',
          'Produced a business and marketing report',
          'Presented strategic recommendations to senior stakeholders',
        ],
      },
      {
        heading: 'Back End Engineer',
        subtitle: 'Lyft, via Forage · Jun 2023',
        body: 'Designed UML diagrams and categorised data for tasks of varying scale.',
        details: [
          'Implemented UML in Python, which was new to me at the time',
          'Used online resources to work through harder tasks',
          'Finished with an efficient result and a deeper understanding of UML',
        ],
      },
      {
        heading: 'Marketing & Research',
        subtitle: 'Spotify online experience · Jul 2020',
        body: 'Researched the market and analysed customer data trends to design a presentation on how to market a film tailored to the service.',
        details: [
          'Organised the data in Excel',
          'Explained the data to my team and led the presentation despite early setbacks',
        ],
      },
    ],
    images: [],
  },
  {
    id: 'exp-2', label: 'Kumon', category: 'experience', angle: 170,
    summary: 'Teaching and leadership experience.',
    entries: [
      {
        heading: 'Teaching Assistant',
        subtitle: 'Kumon, Ashford · Jun 2020 – Feb 2022',
        body: 'Taught students across a range of skill levels, adapting my explanations to each learner to build their confidence with difficult subjects.',
        details: [
          'Later led and instructed other employees on handling documents',
          'Taught specific subjects as well as supporting learners',
        ],
      },
    ],
    images: [],
  },
  {
    id: 'exp-3', label: 'Skills', category: 'experience', angle: 200,
    summary: 'Technical skills, strengths and languages.',
    entries: [
      {
        heading: 'Programming & tools',
        body: 'Python, Java, C++, C#, SQL, NoSQL, web development, command line interfaces, Linux (including Ubuntu), Google Docs and the Office suite.',
      },
      {
        heading: 'Strengths',
        body: 'Detail oriented, professional and a fast learner, with experience helping learners and an understanding of student wellbeing.',
      },
      {
        heading: 'Languages',
        body: 'English (native), Hindi (fluent), German (working proficiency), Spanish (basic).',
      },
    ],
    images: [],
  },

  // ───────── EDUCATION ─────────
  {
    id: 'edu-1', label: 'MSc AI', category: 'education', angle: 30,
    summary: 'MSc Artificial Intelligence with Placement, University of Bath.',
    entries: [
      {
        heading: 'MSc Artificial Intelligence',
        subtitle: 'University of Bath · Sept 2026 – Sept 2028',
        body: 'A postgraduate degree in AI that includes a placement year in industry.',
        details: [
          'Analytic Software Technologies',
          'Understanding Deep Learning',
          'Reinforcement Learning',
          'Foundational Machine Learning',
        ],
      },
    ],
    images: [],
  },
  {
    id: 'edu-2', label: 'BSc Computer Science', category: 'education', angle: 55,
    summary: 'Queen Mary University of London.',
    entries: [
      {
        heading: 'BSc Computer Science',
        subtitle: 'Queen Mary University of London · Sept 2022 – Sept 2025',
        body: 'An undergraduate degree covering software, systems, networking and machine learning.',
      },
      {
        heading: 'Module results',
        body: 'Selected module marks.',
        details: [
          'Graphical User Interfaces: 81.1',
          'Professional Research and Practice: 84.5',
          'Internet Protocols & Applications: 75.8',
          'Distributed Systems: 72.3',
          'Neural Networks: 72.5',
          'Computer Systems and Networks: 70.3',
          'Database Systems: 61.9',
          'Algorithms and Data Structures',
        ],
      },
    ],
    images: [],
  },
  {
    id: 'edu-3', label: 'Courses & A-Levels', category: 'education', angle: 75,
    summary: 'Short courses, certifications and school qualifications.',
    entries: [
      {
        heading: 'IBM RAG and Agentic AI',
        subtitle: 'Professional Specialisation · 2026',
        body: 'A specialisation covering retrieval-augmented generation and agentic AI, with all of its courses completed.',
      },
      {
        heading: 'AWS Cloud Foundation',
        subtitle: '2025',
        body: 'A foundational course in cloud computing on AWS.',
      },
      {
        heading: 'Introduction to Calculus',
        subtitle: 'University of Sydney · 2025',
        body: 'An introductory calculus course.',
      },
      {
        heading: 'A-Levels',
        subtitle: 'The Norton Knatchbull School · Sept 2020 – Jul 2022',
        body: 'Mathematics (A), Computer Science (A), Physics (B).',
      },
    ],
    images: [],
  },
]