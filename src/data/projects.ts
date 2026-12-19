import type { Project } from '../types/portfolio';

export const PROJECTS: Project[] = [
  {
    id: 'multi-layer-hrm',
    title: 'Multi-Layer HRM System',
    organization: 'Amhara Regional Civil Service',
    summary:
      'Deployed enterprise human resource management platform spanning recruitment, employee records, portfolio management, ID-card printing, and leave workflows.',
    category: 'Enterprise',
    status: 'Deployed',
    period: '2024 — Present',
    role: 'Business Analyst (Product Owner) & Project Manager',
    featured: true,
    image: '/src/assets/images/project_ledger_dashboard_1797684481670.jpg',
    imageAlt: 'Minimal dark-mode studio monitor representing an enterprise HRM platform',
    highlights: [
      'Managed product backlog, end-to-end requirements, feature prioritization, and release planning.',
      'Defined functional and non-functional requirements, business rules, user roles, and acceptance criteria.',
      'Designed workflows covering recruitment, employee management, portfolio management, ID-card printing, and leave management.',
      'Coordinated developers, UI/UX designers, QA teams, and civil service stakeholders through UAT and deployment.',
    ],
  },
  {
    id: 'seed-digital-marketing-lab',
    title: 'Digital Marketing Linkage Lab — SEED Program',
    organization: 'MasterCard Foundation / EDI',
    summary:
      'Digital presence and business process redesign initiative supporting 21 SMEs with gap analysis and actionable As-Is/To-Be workflow transformations.',
    category: 'Enterprise',
    status: 'Active',
    period: '2024 — Present',
    role: 'Digital Marketing Lead',
    image: '/src/assets/images/project_design_system_1797684482360.jpg',
    imageAlt: 'Structured dark charcoal glass planes representing digital transformation across 21 SMEs',
    highlights: [
      'Led business process redesign across 21 SMEs via comprehensive gap analysis and As-Is/To-Be transformations.',
      'Oversaw delivery of digital presence platforms enabling SMEs to strengthen market visibility and linkage.',
      'Aligned digital marketing execution with product requirements and stakeholder objectives.',
    ],
    links: [
      { label: 'EthioEdela', url: 'https://ethioedela.com.et/' },
      { label: 'Janos Garment', url: 'https://janosgarment.com.et/' },
      { label: 'Yene Fashion', url: 'https://yenefashion.com.et/' },
    ],
  },
  {
    id: 'north-shewa-jims',
    title: 'North Shewa Justice Information Management System',
    organization: 'gCODE Technologies P.L.C.',
    summary:
      'Justice sector information management platform deployed in a local environment with structured case workflows, role definitions, and stakeholder-validated specifications.',
    category: 'Enterprise',
    status: 'Deployed (Local Environment)',
    period: '2024 — Present',
    role: 'Business Analyst & Project Manager',
    image: '/src/assets/images/project_collab_editor_1797684482518.jpg',
    imageAlt: 'Dark minimalist desk representing documentation and justice information workflows',
    highlights: [
      'Elicited and translated stakeholder requirements into BRD, FRD, SRS, user stories, and use cases.',
      'Managed sprint planning, backlog prioritization, and validation across assigned engineering teams.',
      'Defined test scenarios, UAT criteria, and supported formal product acceptance for local deployment.',
    ],
  },
  {
    id: 'ai-legal-assistant',
    title: 'AI-Based Legal Assistant',
    organization: 'gCODE Technologies P.L.C.',
    summary:
      'Ongoing AI-assisted legal service platform designed to support legal information access and institutional workflows.',
    category: 'Enterprise',
    status: 'In Progress 2026',
    inProgress: true,
    period: '2026',
    role: 'Project Manager',
    image: '/src/assets/images/project_cloud_cli_1797684483647.jpg',
    imageAlt: 'Precision machined dark aluminum fins representing an AI legal system architecture',
    highlights: [
      'Coordinating product scoping, technical alignment, and project milestones with delivery teams.',
      'Translating legal domain needs into clear functional requirements and phased release goals.',
    ],
  },
  {
    id: 'gcode-eservice-platform',
    title: 'gCODE e-Service Platform',
    organization: 'gCODE Technologies P.L.C.',
    summary:
      'Digital public and organizational service delivery platform focused on streamlined workflows and self-service access.',
    category: 'Enterprise',
    status: 'In Progress 2026',
    inProgress: true,
    period: '2026',
    role: 'Business Analyst (Product Owner)',
    highlights: [
      'Owning requirements definition, feature prioritization, user stories, and workflow specification.',
      'Collaborating with design, engineering, and QA to validate acceptance criteria prior to rollout.',
    ],
  },
  {
    id: 'gcode-lightweight-lms',
    title: 'gCODE Lightweight LMS',
    organization: 'gCODE Technologies P.L.C.',
    summary:
      'Streamlined learning management system tailored for accessible course delivery and institutional adoption.',
    category: 'Enterprise',
    status: 'In Progress 2026',
    inProgress: true,
    period: '2026',
    role: 'Business Analyst (Product Owner)',
    highlights: [
      'Defining functional/non-functional requirements, user roles, and streamlined learning workflows.',
      'Managing backlog refinement and UAT readiness across development sprints.',
    ],
  },
  {
    id: 'epsu-university-apps',
    title: 'University Websites & Applications',
    organization: 'Ethiopian Public Service University',
    summary:
      'Product ownership and requirements guidance for university web platforms and digital campus applications.',
    category: 'Enterprise',
    status: 'Ongoing',
    period: '2026',
    role: 'Business Analyst (Product Owner)',
    highlights: [
      'Guiding stakeholder requirements, content architecture, and digital transformation alignment for institutional portals.',
    ],
    links: [{ label: 'epsu.edu.et', url: 'https://www.epsu.edu.et' }],
  },
  {
    id: 'bencnoon-language-project',
    title: 'Benc’noon Language Improvement Project',
    organization: 'Mizan-Tepi University & Bench Maji Zone',
    summary:
      'Collaborative language technology project developing computational tools including Part-of-Speech tagging and grammar resources for Benc’noon.',
    category: 'Academic & Innovation',
    status: 'Completed',
    period: 'Sep 2016 — Jan 2018',
    role: 'Collaborator & Researcher',
    highlights: [
      'Initiated and implemented in collaboration with the School of Computing and Informatics and Bench Maji Zone.',
      'Developed foundational language technology tools such as Part-of-Speech tagging and grammar resources.',
    ],
  },
  {
    id: 'shekknoon-language-project',
    title: 'Shekk’noon Language Improvement Project',
    organization: 'Mizan-Tepi University & Sheka Zone',
    summary:
      'Language technology initiative building Part-of-Speech tagging and grammar tools for the local Shekk’noon language.',
    category: 'Academic & Innovation',
    status: 'Completed',
    period: 'Sep 2016 — Jun 2019',
    role: 'Collaborator & Researcher',
    highlights: [
      'Implemented in partnership with the School of Computing and Informatics and Sheka Zone.',
      'Resulted in published HMM-based Part-of-Speech tagger research in the International Journal of Computing (2021).',
    ],
  },
  {
    id: 'mtu-incubation-center',
    title: 'Establishment of Incubation Center',
    organization: 'Mizan-Tepi University, Tepi Campus',
    summary:
      'Campus entrepreneurship and innovation hub established from initial concept proposal through launch.',
    category: 'Academic & Innovation',
    status: 'Completed',
    period: 'Sep 2016 — Jun 2017',
    role: 'Founding Team Member',
    highlights: [
      'Actively contributed from proposing the initial concept through launching the center and welcoming students with business ideas.',
    ],
  },
  {
    id: 'info-sec-awareness-study',
    title: 'Information Security Practices & Awareness Study',
    organization: 'Ethiopian Higher Academic Institutions',
    summary:
      'Empirical assessment of information security practices and awareness among academic staff across Ethiopian higher education.',
    category: 'Academic & Innovation',
    status: 'Completed',
    period: 'Sep 2023 — Feb 2024',
    role: 'Researcher / Co-PI',
    highlights: [
      'Examined institutional security awareness and everyday information security habits among academic employees.',
    ],
  },
  {
    id: 'integrated-stem-framework',
    title: 'Developing Framework for Integrated STEM Education',
    organization: 'Debre Berhan University',
    summary:
      'Framework development initiative strengthening integrated Science, Technology, Engineering, and Mathematics education.',
    category: 'Academic & Innovation',
    status: 'Completed',
    period: 'Sep 2021 — Sep 2022',
    role: 'Principal Investigator',
    highlights: [
      'Investigated teacher and student perceptions and designed a structured framework for integrated STEM delivery.',
    ],
  },
  {
    id: 'iot-cause-analysis',
    title: 'Cause Analysis on Research & Community Services Performance',
    organization: 'Institute of Technology, Debre Berhan University',
    summary:
      'Institutional study examining root causes of underperformance in research and community service delivery.',
    category: 'Academic & Innovation',
    status: 'Completed',
    period: 'Sep 2019 — Jun 2020',
    role: 'Researcher',
    highlights: [
      'Initiated by Debre Berhan University Institute of Technology to identify operational and structural barriers.',
    ],
  },
];
