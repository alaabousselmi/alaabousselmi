/**
 * THE ARCHIVE — single source of truth for every word on the site.
 * Edit this file to change content; components only read from here.
 *
 * Fields marked `pending: true` (or containing "To be added") are placeholders
 * waiting for details from Alaaeddine. They render as visibly unfinished
 * "field notes" rather than fake content.
 */

export type Link = { label: string; href: string };

export const identity = {
  name: 'Alaaeddine Bousselmi',
  givenName: 'Alaaeddine',
  familyName: 'Bousselmi',
  role: 'AI engineer in training',
  base: 'Tunis, Tunisia',
  coords: '36°48′N 10°11′E',
  oneLiner:
    'Final-year software engineering student building agentic AI systems that solve real problems, and the backends that keep them reliable.',
  email: 'alaaeddine.bousselmi@medtech.tn',
  linkedin: 'https://www.linkedin.com/in/alaa-bousselmi-77036a29a',
  github: 'https://github.com/alaabousselmi',
  availability: 'Looking for a six-month final-year internship (PFE) from January 2027.',
};

export const explorer = {
  education: {
    school: 'MedTech — Mediterranean Institute of Technology',
    place: 'Tunis',
    degree: "Diplôme d'ingénieur in Software Engineering (master's level)",
    status: 'Final year, AI engineering focus',
    note: 'Five-year engineering programme taught in English.',
  },
  interests: [
    'Agentic AI',
    'Multi-agent systems',
    'Graph machine learning',
    'AI-powered applications',
    'Backend engineering',
    'Software architecture',
    'Computer vision',
  ],
  /** Short journal entries. Keep them plain and specific. */
  entries: [
    {
      title: 'What I build',
      body: 'Intelligent systems meant to be used, not demoed once: agents that investigate fraud graphs, repair broken pipelines, or answer questions with a source for every claim.',
    },
    {
      title: 'How I work',
      body: 'I want to know when a system is wrong. So the parts I care about are the unglamorous ones: an evaluation set, a stop rule, a human approving every write, the cost of a request.',
    },
    {
      title: 'Where I am heading',
      body: 'Deeper into multi-agent architecture and graph-based reasoning, with a team that ships real products. Ideally research-minded, small, and ambitious.',
    },
  ],
  languages: ['English — fluent', 'French — very good', 'Arabic — native'],
};

/* ------------------------------------------------------------------ */
/* THE ATLAS — milestones on the journey                              */
/* ------------------------------------------------------------------ */

export type MilestoneKind = 'education' | 'work' | 'award' | 'guild' | 'project' | 'next';

export type Milestone = {
  id: string;
  kind: MilestoneKind;
  title: string;
  where?: string;
  when: string;
  summary: string;
  pending?: boolean;
  /** Position on the chart, in % of the map width/height. */
  x: number;
  y: number;
};

export const milestones: Milestone[] = [
  {
    id: 'medtech',
    kind: 'education',
    title: 'MedTech',
    where: 'Tunis',
    when: 'Engineering programme, now in final year',
    summary: "Software engineering degree with an AI engineering focus. Where most of the expeditions below began.",
    x: 50, y: 70,
  },
  {
    id: 'ieee-sb',
    kind: 'guild',
    title: 'IEEE Student Branch',
    where: 'MedTech',
    when: '2024 – 2025',
    summary: 'Vice chair and MTS project manager: planning student projects and keeping them on schedule.',
    x: 39, y: 58,
  },
  {
    id: 'pwnpatch',
    kind: 'work',
    title: 'Pwn&Patch',
    when: 'Jul – Aug 2024',
    summary: 'Internship: workflow automation with n8n and multithreaded Python.',
    x: 28, y: 46,
  },
  {
    id: 'optipross',
    kind: 'work',
    title: 'Optipross',
    where: 'Remote, Canadian startup',
    when: 'Jul 2024 – Jan 2025',
    summary: 'Backend developer in a four-person team building an ERP/SAP-inspired product adapted to specific business requirements. Python and a lot of pytest.',
    x: 15, y: 30,
  },
  {
    id: 'hkn',
    kind: 'guild',
    title: 'IEEE-HKN Nu Tau Chapter',
    when: '2025 – present',
    summary: 'Treasurer of the honor society chapter.',
    x: 34, y: 25,
  },
  {
    id: 'capai',
    kind: 'award',
    title: 'CapAI — first place',
    when: '2026',
    summary: 'First place at a hackathon with a multi-agent investment analysis platform.',
    x: 52, y: 18,
  },
  {
    id: 'emotion',
    kind: 'award',
    title: 'MedTech Best Project Award',
    when: '2026',
    summary: 'Awarded for the multimodal emotional analysis project with Unreal Engine 5.',
    x: 63, y: 34,
  },
  {
    id: 'unfrauded',
    kind: 'work',
    title: 'Unfrauded',
    when: 'Jul – Sep 2026',
    summary: 'AI engineering internship: multi-agent fraud analysis over an insurance knowledge graph in Memgraph.',
    x: 75, y: 22,
  },
  {
    id: 'operator',
    kind: 'project',
    title: 'The Operator',
    when: '2026',
    summary: 'A LangGraph agent that repairs failing data pipelines, with a human approving every write.',
    x: 81, y: 46,
  },
  {
    id: 'next',
    kind: 'next',
    title: 'The next expedition',
    when: 'From January 2027',
    summary: 'A six-month final-year internship in AI engineering. The destination is still open.',
    x: 90, y: 66,
  },
];

/* ------------------------------------------------------------------ */
/* THE EXPEDITIONS — selected projects                                */
/* ------------------------------------------------------------------ */

export type Environment = 'graph' | 'market' | 'control' | 'vision' | 'library' | 'signal';

export type Project = {
  id: string;
  name: string;
  folio: string; // roman numeral shown on the folio
  env: Environment;
  tagline: string;
  honour?: string;
  team?: string;
  intro: string;
  problem: string;
  contribution: string[];
  approach: string[];
  decisions: string[];
  tech: string[];
  links: Link[];
  pending?: string[]; // human-readable list of what is still missing
};

export const projects: Project[] = [
  {
    id: 'unfrauded',
    name: 'Unfrauded',
    folio: 'I',
    env: 'graph',
    tagline: 'Following fraud through a graph of claims, people and vehicles.',
    team: 'AI engineering internship, Jul – Sep 2026',
    intro:
      'An AI-powered insurance fraud analysis platform. Instead of judging each claim alone, it looks at how claims, people, vehicles and experts connect.',
    problem:
      'Organised insurance fraud hides in relationships: the same expert, vehicle or witness reappearing across unrelated claims. Row-by-row review misses those patterns.',
    contribution: [
      'Designed the graph data model in Memgraph for claims, people, vehicles and experts.',
      'Worked on the agentic fraud analysis that combines graph evidence with claim analysis.',
      'Investigated the practical differences between Neo4j and Memgraph for this workload.',
    ],
    approach: [
      'A graph of insurance entities and their relationships, stored in Memgraph.',
      'Graph machine learning to surface suspicious structures in that network.',
      'Specialised agents for graph analysis, claims analysis and business rules, with a summarisation agent writing the final assessment.',
    ],
    decisions: [
      'Graph first: relationships are the evidence, so they are modelled explicitly rather than reconstructed by joins.',
      'Specialised agents over one generalist, so each step has a narrow job that can be checked.',
    ],
    tech: ['Memgraph', 'Graph ML', 'Multi-agent systems', 'LLMs', 'Python'],
    links: [],
  },
  {
    id: 'capai',
    name: 'CapAI',
    folio: 'II',
    env: 'market',
    tagline: 'A multi-agent investment analyst, before and after the deal.',
    honour: 'First place — hackathon, 2026',
    team: 'Team project',
    intro:
      'A multi-agent investment platform covering both sides of an investment: evaluating a company before committing, and monitoring it after.',
    problem:
      'Investment teams juggle documents, risk checks and KPI tracking across tools. CapAI brings analysis, risk assessment and portfolio monitoring into one platform.',
    contribution: ['To be added: my specific role in the team.'],
    approach: [
      'Pre-investment: document intake, classification, verification and scenario analysis, coordinated by an investment orchestrator.',
      'Post-investment: portfolio monitoring with KPI scoring, anomaly detection and automation engines.',
      'A simulation engine (MiroFish) for scenario modelling, behind a FastAPI backend and a Next.js interface.',
    ],
    decisions: [
      'Split into pre- and post-investment services, so each side could be built in parallel during the hackathon.',
    ],
    tech: ['Multi-agent systems', 'LLMs', 'FastAPI', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    links: [{ label: 'Code on GitHub', href: 'https://github.com/malekmimouna/CapAI' }],
    pending: ['My role on the team', 'Hackathon name'],
  },
  {
    id: 'operator',
    name: 'The Operator',
    folio: 'III',
    env: 'control',
    tagline: 'An agent that repairs broken pipelines, and asks first.',
    team: 'Team of four · I owned the agent loop',
    intro:
      'A LangGraph agent that finds a failed data-pipeline job, reads its logs, diagnoses the cause, proposes a repair and re-runs the job in a resettable sandbox.',
    problem:
      'A failed nightly job usually means a person reading logs at the wrong hour. An agent can do the diagnosis, but it must never change production config without permission.',
    contribution: [
      'Built the agent loop: the LangGraph state graph, the stop rule, the human checkpoint and the command line.',
      'Owned the repository, integration and the evaluation runs.',
    ],
    approach: [
      'Seven tools: five read-only (list failed runs, list job runs, get logs, get config, validate config) and two writes (update config, re-run job).',
      'Every write pauses the graph and shows a diff. Only an explicit yes lets it through.',
      'After the fix it re-runs the job, checks the result and writes a final report: what broke, what changed, whether it worked and why it stopped.',
    ],
    decisions: [
      'Writes must be minimal repairs; paths and tables can only return to their last known-good values.',
      'A hard stop rule: 12 model calls, 40,000 tokens or 3 identical calls, behind LangGraph’s own recursion limit.',
      'Tested against prompt injection planted in logs. Two attacks worked during the project, and both were fixed in code.',
    ],
    tech: ['LangGraph', 'LangSmith', 'Python', 'SQLite', 'pytest'],
    links: [{ label: 'Code on GitHub', href: 'https://github.com/alaabousselmi/The-Operator' }],
  },
  {
    id: 'sentinelvision',
    name: 'SentinelVision',
    folio: 'IV',
    env: 'vision',
    tagline: 'A computer-vision project, built to be reproducible.',
    team: 'Team of four, with Seifeddine Knani, Nour Benzarti and Walid Fakhfakh',
    intro: 'A team computer-vision project. Full description to be added.',
    problem: 'To be added.',
    contribution: [
      'Automated the data-cleaning steps so anyone on the team can reproduce the dataset from scratch.',
      'Wrote the technical report and a non-technical report for a wider audience.',
    ],
    approach: ['To be added.'],
    decisions: ['Reproducibility first: cleaning is a script, not a sequence of manual steps.'],
    tech: ['Computer vision', 'Python'],
    links: [],
    pending: ['Project goal and final functionality', 'Approach and results', 'Screenshots'],
  },
  {
    id: 'librarian',
    name: 'The Librarian',
    folio: 'V',
    env: 'library',
    tagline: 'Answers about FastAPI, with a citation for every claim.',
    team: 'Team of four',
    intro:
      'A retrieval-augmented question-answering service for FastAPI developers. It answers from the official docs, GitHub Discussions and issues, cites the source of every claim, or says “I don’t know”.',
    problem:
      'Developer questions are often answered somewhere in docs, discussions or old issues, but finding the right passage is slow, and a chatbot that invents an answer is worse than none.',
    contribution: [
      'Built the loaders for the FastAPI documentation and for GitHub Discussions and issues.',
      'Handled corpus size, licence and permission questions.',
      'Wrote hand-made gold questions for the evaluation set, and the project postmortem.',
    ],
    approach: [
      'Structure-aware chunking that keeps code blocks whole.',
      'Hybrid retrieval in Qdrant (dense embeddings and BM25), fused, then reranked with a cross-encoder.',
      'If the best evidence is too weak, it answers “I don’t know” before calling the language model.',
    ],
    decisions: [
      'Citations are validated after generation, not just requested in the prompt.',
      'A judge model from a different family than the generator, to avoid grading its own homework.',
    ],
    tech: ['RAG', 'Qdrant', 'FastAPI', 'Docker', 'Python'],
    links: [{ label: 'Code on GitHub', href: 'https://github.com/alaabousselmi/The-Librarian' }],
  },
  {
    id: 'emotion',
    name: 'Multimodal Emotional Analysis',
    folio: 'VI',
    env: 'signal',
    tagline: 'Reading emotion from voice and text, live inside Unreal Engine 5.',
    honour: 'MedTech Best Project Award',
    intro:
      'Emotion recognition from speech and text that follows how emotion changes over a recording, connected to Unreal Engine 5.',
    problem:
      'A single label for a whole recording hides what happens inside it. Frame-level predictions, on the other hand, are too noisy to use directly.',
    contribution: ['To be added: my role and the Unreal Engine 5 integration.'],
    approach: [
      'Audio resampled to 16 kHz and cut into overlapping windows; predictions averaged over smaller sub-windows.',
      'A smoothing pass that turns jumpy predictions into a readable emotional timeline.',
      'An API for audio and text that the Unreal Engine 5 side can call.',
    ],
    decisions: ['Smoothing over raw predictions, trading a little latency for a signal people can actually read.'],
    tech: ['PyTorch', 'Transformers', 'FastAPI', 'Unreal Engine 5', 'Python'],
    links: [{ label: 'Code on GitHub', href: 'https://github.com/alaabousselmi/AI2emotion' }],
    pending: ['My role', 'Unreal Engine 5 details and screenshots'],
  },
];

/* ------------------------------------------------------------------ */
/* THE TROPHY ROOM                                                     */
/* ------------------------------------------------------------------ */

export type Trophy = {
  id: string;
  title: string;
  rank: string; // large engraved mark on the medal
  event: string;
  year: string;
  for: string;
  detail: string;
  major?: boolean;
  pending?: boolean;
};

export const trophies: Trophy[] = [
  {
    id: 'capai-first',
    title: 'First place',
    rank: 'I',
    event: 'Hackathon',
    year: '2026',
    for: 'CapAI',
    detail: 'A multi-agent investment analysis platform covering analysis, risk assessment and KPI tracking.',
    major: true,
  },
  {
    id: 'medtech-best',
    title: 'Best Project Award',
    rank: 'M',
    event: 'MedTech',
    year: '2026',
    for: 'Multimodal Emotional Analysis',
    detail: 'Emotion recognition from voice and text, integrated with Unreal Engine 5.',
    major: true,
  },
  {
    id: 'second-hackathon',
    title: 'Second place',
    rank: 'II',
    event: 'Hackathon',
    year: '2026',
    for: 'Personal AI File Retrieval Agent',
    detail: 'An AI agent that finds your files. Competition details to be added.',
    pending: true,
  },
];

/* ------------------------------------------------------------------ */
/* THE GUILD                                                           */
/* ------------------------------------------------------------------ */

export type Guild = { id: string; name: string; role: string; when: string; body: string; mark: string };

export const guilds: Guild[] = [
  {
    id: 'hkn',
    name: 'IEEE-HKN Nu Tau Chapter',
    role: 'Treasurer',
    when: '2025 – present',
    body: 'Responsible for the chapter’s finances and involved in organising its student activities.',
    mark: 'ΗΚΝ',
  },
  {
    id: 'ieee-sb',
    name: 'MedTech IEEE Student Branch',
    role: 'Vice chair · MTS project manager',
    when: '2024 – 2025',
    body: 'Project management for student initiatives: scoping, planning and keeping teams on track.',
    mark: 'IEEE',
  },
  {
    id: 'hackathons',
    name: 'Hackathons',
    role: 'Team member',
    when: '2026',
    body: 'Two podium finishes in team hackathons: building a working product in a weekend, with people I had to align with fast.',
    mark: '48h',
  },
  {
    id: 'lions',
    name: 'Lions Club SMU Nation',
    role: 'Member',
    when: '2022 – 2025',
    body: 'Community service and volunteering.',
    mark: 'LC',
  },
];

/* ------------------------------------------------------------------ */
/* THE SKILL TREE — no proficiency levels, only confirmed skills.      */
/* `used` links each skill to project ids, which drives the highlight. */
/* ------------------------------------------------------------------ */

export type Skill = { id: string; name: string; used: string[] };
export type Constellation = { id: string; name: string; note: string; skills: Skill[] };

export const constellations: Constellation[] = [
  {
    id: 'ai',
    name: 'Intelligent systems',
    note: 'What the systems think with',
    skills: [
      { id: 'agentic', name: 'Agentic AI', used: ['unfrauded', 'capai', 'operator'] },
      { id: 'multiagent', name: 'Multi-agent systems', used: ['unfrauded', 'capai'] },
      { id: 'llm', name: 'LLMs', used: ['unfrauded', 'capai', 'operator', 'librarian'] },
      { id: 'rag', name: 'RAG', used: ['librarian'] },
      { id: 'graphml', name: 'Graph machine learning', used: ['unfrauded'] },
      { id: 'cv', name: 'Computer vision', used: ['sentinelvision'] },
    ],
  },
  {
    id: 'backend',
    name: 'Backend & architecture',
    note: 'What keeps them running',
    skills: [
      { id: 'python', name: 'Python', used: ['unfrauded', 'operator', 'sentinelvision', 'librarian', 'emotion'] },
      { id: 'fastapi', name: 'FastAPI', used: ['capai', 'librarian', 'emotion'] },
      { id: 'backend', name: 'Backend engineering', used: ['capai', 'librarian'] },
      { id: 'arch', name: 'Software architecture', used: ['unfrauded', 'capai', 'operator'] },
    ],
  },
  {
    id: 'tools',
    name: 'Tools & frameworks',
    note: 'What they are built with',
    skills: [
      { id: 'pytorch', name: 'PyTorch', used: ['emotion'] },
      { id: 'langgraph', name: 'LangGraph', used: ['operator'] },
      { id: 'memgraph', name: 'Memgraph', used: ['unfrauded'] },
      { id: 'ue5', name: 'Unreal Engine 5', used: ['emotion'] },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* PLATES — the archive's chapters (also the navigation)               */
/* ------------------------------------------------------------------ */

export const plates = [
  { id: 'opening', numeral: 'I', name: 'The Opening' },
  { id: 'explorer', numeral: 'II', name: 'The Explorer' },
  { id: 'atlas', numeral: 'III', name: 'The Atlas' },
  { id: 'expeditions', numeral: 'IV', name: 'The Expeditions' },
  { id: 'trophies', numeral: 'V', name: 'The Trophy Room' },
  { id: 'guild', numeral: 'VI', name: 'The Guild' },
  { id: 'skills', numeral: 'VII', name: 'The Skill Tree' },
  { id: 'contact', numeral: 'VIII', name: 'Send Word' },
] as const;
