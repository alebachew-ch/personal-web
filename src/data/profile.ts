import type {
  EducationItem,
  ExperienceItem,
  LanguageProficiency,
  LeadershipItem,
  ThesisItem,
} from '../types/portfolio';

export const PROFILE = {
  brand: 'Alebachew Chiche',
  fullName: 'Alebachew Chiche Zewdu',
  role: 'Assistant Professor & Dean · IT Business Analyst & PM',
  location: 'Addis Ababa, Ethiopia',
  primaryEmail: 'alebachew.chz@gmail.com',
  institutionalEmail: 'alebachew.chiche@epsu.edu.et',
  phone: '+251 919 823 611',
  phoneHref: 'tel:+251919823611',
  whatsappHref: 'https://wa.me/251919823611',
  headline: 'Bridging computing leadership, enterprise delivery, and cybersecurity research.',
  lead: 'Assistant Professor and Dean of the College of Computing and Digitalization at Ethiopian Public Service University, and IT Business Analyst (Product Owner), Project Manager, and Digital Marketing Lead at gCODE Technologies P.L.C.',
  heroImage: '/src/assets/images/hero_workspace_portrait_1797684482388.jpg',
  heroImageAlt: 'Minimal dark concrete studio desk with a laptop and warm brass lamp',
  portraitImage: '/src/assets/images/alebachew_portrait.png',
  portraitAlt: 'Portrait photograph of Alebachew Chiche Zewdu',
  cvDownloads: [
    {
      label: 'Latest CV (PDF)',
      href: '/assets/aistudio/Alebachew_CV_2026_Latest_356a8ff5.pdf',
      filename: 'Alebachew_Chiche_CV_2026.pdf',
    },
    {
      label: 'Europass CV (PDF)',
      href: '/assets/aistudio/Euro_cv_Alebachew2_5a7149bf.pdf',
      filename: 'Alebachew_Chiche_Europass_CV.pdf',
    },
  ],
  profiles: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/alebachew-ch-zewdu-a81424140',
      handle: 'alebachew-ch-zewdu',
    },
    {
      label: 'Google Scholar',
      href: 'https://scholar.google.com/citations?user=jAvGSHQAAAAJ&hl=en',
      handle: 'Scholar Profile',
    },
    {
      label: 'ORCID',
      href: 'https://orcid.org/0000-0003-2668-6509',
      handle: '0000-0003-2668-6509',
    },
    {
      label: 'EPSU',
      href: 'https://www.epsu.edu.et',
      handle: 'www.epsu.edu.et',
    },
    {
      label: 'gCODE Technologies',
      href: 'https://www.gcode.com.et',
      handle: 'www.gcode.com.et',
    },
  ],
  stats: [
    { value: '10+', label: 'Years teaching, research & leadership' },
    { value: '10', label: 'Journal articles, book & chapter' },
    { value: '7', label: 'Enterprise & public-sector deliveries' },
    { value: '9', label: 'International peer-review journals' },
  ],
  bioParagraphs: [
    'Alebachew Chiche Zewdu holds an MSc in Computer Networking (Jimma University, 2016) and a BSc in Information Systems (Hawassa University, 2012). He is an Assistant Professor and Dean of the College of Computing and Digitalization at Ethiopian Public Service University, with over a decade of experience in teaching, research, and academic leadership.',
    'He has served in roles including Head of Department, Associate Dean for Academic Affairs, Digitalization Coordinator, and College Dean—contributing to curriculum development and institutional digital transformation. Alongside academia, he serves at gCODE Technologies P.L.C. as Business Analyst (Product Owner), Project Manager, and Digital Marketing Team Lead.',
    'His research focuses on computer networks, cybersecurity, AI for cybersecurity, machine learning, intrusion detection, and natural language processing for local Ethiopian languages. He has supervised and examined graduate theses, led university-funded research grants, and serves as a peer reviewer for international journals.',
  ],
};

export const ACADEMIC_EXPERIENCE: ExperienceItem[] = [
  {
    period: 'Jan 2026 — Present',
    role: 'Assistant Professor',
    organization: 'Ethiopian Public Service University',
    location: 'Addis Ababa, Ethiopia',
    sector: 'College of Computing and Digitalization',
    websiteUrl: 'https://www.epsu.edu.et',
    highlights: [
      'Serving as Assistant Professor and Dean of the College of Computing and Digitalization.',
      'Contributing to institutional digital transformation, curriculum development, and academic governance.',
    ],
  },
  {
    period: 'Jul 2022 — Dec 2025',
    role: 'Assistant Professor',
    organization: 'Debre Berhan University',
    location: 'Debre Berhan, Ethiopia',
    sector: 'Department of Information Systems / College of Computing',
    highlights: [
      'Teaching undergraduate students and advising/mentoring undergraduate and graduate students.',
      'Leading the College as Dean of College of Computing (Dec 2023 — Jan 2026).',
    ],
  },
  {
    period: 'Mar 2019 — Jul 2022',
    role: 'Lecturer',
    organization: 'Debre Berhan University',
    location: 'Debre Berhan, Ethiopia',
    sector: 'Department of Information Systems',
    highlights: [
      'Teaching, assisting, advising, and mentoring undergraduate students.',
      'Led the Department of Information Systems as Head of Department.',
    ],
  },
  {
    period: 'Jun 2016 — Mar 2019',
    role: 'Lecturer',
    organization: 'Mizan-Tepi University',
    location: 'Tepi, Ethiopia',
    sector: 'Department of Information Systems',
    highlights: [
      'Teaching, assisting, advising, and mentoring undergraduate students.',
      'Led the Information Systems Department as Head of Department (Dec 2016 — Mar 2019).',
    ],
  },
  {
    period: 'Oct 2015 — Jun 2016',
    role: 'Assistant Lecturer',
    organization: 'Mizan-Tepi University',
    location: 'Tepi, Ethiopia',
    sector: 'Department of Information Systems',
    highlights: [
      'Assisting, teaching, advising, and mentoring undergraduate students.',
    ],
  },
  {
    period: 'Aug 2012 — Oct 2013',
    role: 'Graduate Assistant II',
    organization: 'Mizan-Tepi University',
    location: 'Tepi, Ethiopia',
    sector: 'Department of Information Systems',
    highlights: [
      'Assisting, teaching, advising, and mentoring undergraduate students.',
    ],
  },
];

export const INDUSTRY_EXPERIENCE: ExperienceItem[] = [
  {
    period: 'Apr 2024 — Present',
    role: 'IT Business Analyst (Product Owner), Project Manager & Digital Marketing Team Lead',
    organization: 'gCODE Technologies P.L.C.',
    location: 'Debre Berhan, Ethiopia',
    sector: 'Information and Communication',
    websiteUrl: 'https://www.gcode.com.et',
    highlights: [
      'Manage product backlogs, end-to-end requirements, feature prioritization, and release planning across Multi-Layer HRM, Justice Information Management, and MasterCard Foundation SEED program projects.',
      'Elicit and translate stakeholder needs into BRD, FRD, SRS, user stories, use cases, business rules, workflows, user roles, and acceptance criteria.',
      'Lead business process redesign across 21 SMEs through gap analysis and actionable As-Is/To-Be workflow transformations (MasterCard Foundation SEED Program).',
      'Collaborate with developers, UI/UX designers, QA teams, and stakeholders on refinement, sprint planning, test scenarios, UAT, and product acceptance.',
      'Design workflows for recruitment, employee management, portfolio management, ID-card printing, and leave management systems; prepare business/technical proposals and solution specifications.',
    ],
  },
];

export const LEADERSHIP_ROLES: LeadershipItem[] = [
  {
    period: 'Feb 2026 — Present',
    role: 'Dean, College of Computing and Digitalization',
    organization: 'Ethiopian Public Service University, Ethiopia',
  },
  {
    period: 'Dec 2023 — Jan 2026',
    role: 'Dean, College of Computing',
    organization: 'Debre Berhan University, Ethiopia',
  },
  {
    period: 'Jul 2023 — Dec 2023',
    role: 'Coordinator for Digitalization in Teaching & Learning (University of Applied Sciences)',
    organization: 'Debre Berhan University, Ethiopia',
  },
  {
    period: 'Oct 2022 — Jul 2023',
    role: 'Associate Dean for Academic Affairs, College of Computing',
    organization: 'Debre Berhan University, Ethiopia',
  },
  {
    period: 'Jan 2022 — Oct 2022',
    role: 'Head, Department of Information Systems',
    organization: 'Debre Berhan University, Ethiopia',
  },
  {
    period: 'Dec 2016 — Mar 2019',
    role: 'Head, Department of Information Systems, School of Computing',
    organization: 'Mizan-Tepi University, Ethiopia',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: 'Oct 2014 — Jul 2016',
    degree: 'MSc in Computer Networking',
    institution: 'Jimma University',
    location: 'Jimma, Ethiopia',
    thesisOrProject: 'MSc Thesis: Designing an Intelligent Network Intrusion Detection System',
    websiteUrl: 'https://www.ju.edu.et',
  },
  {
    period: 'Dec 2009 — Jul 2012',
    degree: 'BSc in Information Systems',
    institution: 'Hawassa University',
    location: 'Hawassa, Ethiopia',
    thesisOrProject: 'Graduate Project: Development of an E-Commerce Platform',
    websiteUrl: 'https://www.hu.edu.et',
  },
];

export const THESES: ThesisItem[] = [
  {
    type: 'Supervised',
    title: 'Developing a hybrid knowledge-based system for cholera disease diagnosis and treatment in the case of Bedeno Referral Hospital',
    student: 'Ahmed Abdurahman',
    institution: 'Debre Berhan University',
    year: '2023',
  },
  {
    type: 'Supervised',
    title: 'Energy efficient Grid and Cluster based Sensor node Routing Protocol for Wireless Sensor Network (EGCSRPWSN)',
    student: 'Mengistu Belete',
    institution: 'Debre Berhan University',
    year: '2023',
  },
  {
    type: 'Examined',
    title: 'An Enhanced Key Schedule Mechanism to Improve the Security Strength of Data Encryption Standard Algorithm',
    student: 'Belisty Gashu',
    institution: 'Debre Berhan University',
    year: '2023',
  },
  {
    type: 'Examined',
    title: 'False Information Injection Attack Detection and Isolation of Misbehavior Nodes in VANETs',
    student: 'Abraham Shita',
    institution: 'Debre Berhan University',
    year: '2023',
  },
  {
    type: 'Examined',
    title: 'Security and Efficiency Enhanced Diffie-Hellman Algorithm Using Advanced Encryption Standard and Edward Curve Digital Signature Scheme',
    student: 'Aynadis Getnet',
    institution: 'Debre Berhan University',
    year: '2023',
  },
  {
    type: 'Examined',
    title: 'Securing Vehicular Ad hoc Network Communication from Black hole Attack using Proposed Modified AODV (PMAODV) Algorithm',
    student: 'Befikadu Desalegn',
    institution: 'Debre Berhan University',
    year: '2024',
  },
  {
    type: 'Examined',
    title: 'Performance Enhancement of RYU Controller Software-Defined Networking Using MPLS Network',
    student: 'Habtamu Gebeyehu',
    institution: 'Debre Berhan University',
    year: '2024',
  },
  {
    type: 'Examined',
    title: 'Predicting Maternal Mortality using Machine Learning Techniques in the Case of Tikur Anbesa Specialized Hospital',
    student: 'Getenesh Estifanos',
    institution: 'Debre Berhan University',
    year: '2024',
  },
];

export const PEER_REVIEW_JOURNALS: Array<{ journal: string; publisher: string; since?: string }> = [
  { journal: 'The Journal of Supercomputing', publisher: 'Springer Nature Link', since: 'Mar 2024' },
  { journal: 'Knowledge and Information Systems', publisher: 'Springer Nature Link', since: 'Jan 2024' },
  { journal: 'Journal of Big Data', publisher: 'Springer Nature Link', since: 'Apr 2025' },
  { journal: 'Journal of Ambient Intelligence and Humanized Computing', publisher: 'Springer Nature Link', since: 'Apr 2025' },
  { journal: 'Scientific Reports', publisher: 'Nature', since: 'Nov 2025' },
  { journal: 'International Journal of Data Science and Analytics', publisher: 'Springer Nature Link', since: 'Apr 2026' },
  { journal: 'Discover Artificial Intelligence', publisher: 'Springer' },
  { journal: 'Discover Computing', publisher: 'Springer' },
  { journal: 'PeerJ Computer Science', publisher: 'PeerJ' },
];

export const MEMBERSHIPS = [
  'ISOC Ethiopian Chapter',
  'AIS Ethiopian Chapter',
];

export const CERTIFICATIONS = [
  'Higher Diploma Program (HDP) Certified',
  'International Cyber Security Institute — Certified Network Security Specialist (CNSS)',
  'Training of Trainer on Digital Instructional Design Certified',
  'ICDL Certified Trainer — International Certification of Digital Literacy',
  'Cisco Cybersecurity',
  'Cisco Networking',
  'Data Analysis',
  'AI Fundamentals',
];

export const SKILL_GROUPS = [
  {
    group: 'Technical & Research',
    items: [
      'Computer Networking & Infrastructure',
      'Server Administration',
      'Cybersecurity & Network Security',
      'AI & Machine Learning',
      'Intrusion Detection',
      'Data Science & Analytics',
      'Programming & Databases',
      'Research & Academic Publishing',
    ],
  },
  {
    group: 'Product & Delivery',
    items: [
      'Business & Systems Analysis',
      'Requirements Engineering (BRD, FRD, SRS)',
      'Product Ownership & Management',
      'Agile & Scrum',
      'Product Backlog Management',
      'User Stories & Acceptance Criteria',
      'Business Process Modeling',
      'Project & Grant Management',
    ],
  },
  {
    group: 'Leadership & Tools',
    items: [
      'IT Leadership & Management',
      'Digital Transformation',
      'Stakeholder Management',
      'Curriculum Development & Teaching',
      'Thesis Supervision & Examination',
      'Team Leadership & Decision-Making',
      'Microsoft Office, Outlook, Google Workspace & Zoom',
    ],
  },
];

export const LANGUAGES: LanguageProficiency[] = [
  {
    language: 'Amharic',
    note: 'Mother tongue',
    listening: 'Native',
    reading: 'Native',
    spokenProduction: 'Native',
    spokenInteraction: 'Native',
    writing: 'Native',
  },
  {
    language: 'English',
    note: 'Proficient user (CEFR)',
    listening: 'C1',
    reading: 'C2',
    spokenProduction: 'C1',
    spokenInteraction: 'C1',
    writing: 'C2',
  },
];
