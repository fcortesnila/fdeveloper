import architectureDiagram from '../assets/avian-vet-architecture.svg'
import assistantFlowDiagram from '../assets/avian-vet-assistant-flow.svg?no-inline'
import patientFlowDiagram from '../assets/avian-vet-patient-flow.svg'

export type ProjectVisualType = 'contacts' | 'api' | 'game' | 'rag' | 'scoop'

export type ProjectLink = {
  label: string
  href: string
  secondary?: boolean
  showOnCard?: boolean
}

export type ProjectSection = {
  heading: string
  body: string
  items?: string[]
  diagram?: {
    src: string
    alt: string
    caption: string
  }
}

export type ProjectGroup = 'case-study' | 'interactive-demo' | 'more-projects'

type ProjectContent = {
  number: string
  slug: string
  group: ProjectGroup
  category: string
  title: string
  description: string
  statusNote?: string
  purpose: string
  implemented: string
  keyTechnologies: string[]
  designNote?: string
  details: ProjectSection[]
  technologies: string[]
  links: ProjectLink[]
}

export type Project = ProjectContent & {
  visual: ProjectVisualType
}

export const featuredProject: ProjectContent & { visual: 'architecture' } = {
  number: '01',
  slug: 'avian-vet',
  group: 'case-study',
  category: 'FULL-STACK STARTER',
  title: 'Avian Vet',
  description: 'A clinic workspace for adding and browsing bird-patient records, with care questions handled through separate local reference retrieval.',
  statusNote: 'Starter prototype; scheduling is not implemented, and it is not deployed or clinically validated.',
  purpose: 'Explore a clinic workspace for bird-patient records and general care information.',
  implemented: 'Add and list patient records, plus ask general care questions of a local assistant. Appointment scheduling is not implemented.',
  keyTechnologies: ['React', 'FastAPI', 'MariaDB', 'Docker Compose'],
  designNote: 'Patient records and care-information retrieval use separate API paths.',
  details: [
    {
      heading: 'What works',
      body: 'The patient-record workflow is limited to creating and listing records. Appointment scheduling is not implemented: the dashboard mentions appointments, but there is no appointment model, API, or interactive workflow.',
      items: [
        'Add a patient: the form submits a name, species, and owner name to the API. Pydantic requires values of at least one character and enforces field-length limits.',
        'Browse patients: the page loads the patient list; the API returns up to 100 records, newest first.',
      ],
      diagram: {
        src: patientFlowDiagram,
        alt: 'Patient record flow from the browser through FastAPI validation and SQLAlchemy to MariaDB, with a separate read path back to the patient list.',
        caption: 'Patient creation and listing use separate API requests to persist and retrieve records.',
      },
    },
    {
      heading: 'System architecture',
      body: 'The React/TypeScript browser sends HTTP requests to the FastAPI service using VITE_API_URL. Patient endpoints use SQLAlchemy to read and write MariaDB, whose data lives in a Docker Compose named volume. The separate assistant endpoint searches local Markdown knowledge files and returns its response to the browser; it does not read patient records.',
      diagram: {
        src: architectureDiagram,
        alt: 'System architecture connecting the React and TypeScript frontend to FastAPI, Pydantic, SQLAlchemy, MariaDB, and a separate local Markdown retrieval path.',
        caption: 'Patient persistence and care-information retrieval are separate paths.',
      },
    },
    {
      heading: 'Care-information assistant',
      body: 'The current baseline lowercases the question, takes words of at least three letters, and ranks local Markdown files by matching-word occurrence. It returns up to two source filenames with each file’s first 500 characters as an excerpt, alongside a fixed general-information response and emergency notice. No-match questions receive no citations and a suggestion to contact the clinic. A model provider is proposed in the AI plan as future work; none is configured. Citations contain a filename and leading excerpt, rather than a query-matched passage.',
      diagram: {
        src: assistantFlowDiagram,
        alt: 'Care question flow through lowercase tokenization, local Markdown matching, source excerpts, and a fixed general-information response.',
        caption: 'The current assistant uses local word matching; it does not call a model or inspect patient data.',
      },
    },
    {
      heading: 'Engineering decisions',
      body: 'Two choices keep the initial system easier to inspect:',
      items: [
        'Patient records and general care retrieval have separate API paths; the assistant searches knowledge files rather than patient data.',
        'Pydantic request schemas constrain required patient fields and maximum lengths before records are persisted.',
      ],
    },
    {
      heading: 'Verification',
      body: 'The backend pytest suite checks the empty-question safety notice and the unmatched-question fallback. Frontend Playwright tests exercise adding a patient and displaying an assistant answer with a citation using mocked API responses. GitHub Actions runs backend pytest, the frontend npm test command (configured to pass when there are no unit tests), Playwright, and a production build on pull requests and pushes to main. The README documents local setup: configure the MariaDB passwords in .env, run docker compose up --build, then open the web app at localhost:5173 or API docs at localhost:8000/docs.',
    },
  ],
  technologies: ['React', 'TypeScript', 'FastAPI', 'MariaDB', 'Docker Compose', 'Terraform (deployment stub)'],
  links: [
    { label: 'Code', href: 'https://github.com/fcortesnila/avian-vet' },
    { label: 'README & local setup', href: 'https://github.com/fcortesnila/avian-vet#readme', secondary: true, showOnCard: false },
    { label: 'CI workflow', href: 'https://github.com/fcortesnila/avian-vet/blob/main/.github/workflows/ci.yml', secondary: true, showOnCard: false },
  ],
  visual: 'architecture',
}

export const projects: Project[] = [
  {
    number: '04',
    slug: 'phone-book',
    group: 'interactive-demo',
    category: 'CONTACT MANAGEMENT DEMO',
    title: 'Phone Book',
    description: 'Search, add, edit, and delete synthetic contacts. The React frontend persists to localStorage; a separate FastAPI service uses SQLite. They are not connected, so their data does not sync.',
    purpose: 'A browser-based contact-management demo for synthetic data only.',
    implemented: 'The React app searches, adds, edits, and deletes contacts in localStorage. A separate FastAPI/SQLite service is included but is not connected to the frontend.',
    keyTechnologies: ['React', 'Vite', 'FastAPI', 'SQLite'],
    details: [
      {
        heading: 'Contact management in the browser',
        body: 'The React interface demonstrates the everyday contact workflow: search, add, edit, and delete. The frontend keeps its data in localStorage.',
      },
      {
        heading: 'A separate API example',
        body: 'The repository also includes a FastAPI service backed by SQLite. It is a separate implementation, not a backend connected to the React app, so contact data does not sync between them.',
      },
      {
        heading: 'Demo data only',
        body: 'This project is intended as a local demo using synthetic data, not as a service for real personal information.',
      },
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'FastAPI', 'SQLite'],
    links: [
      { label: 'Demo', href: 'https://fcortesnila.github.io/phone-book/' },
      { label: 'Code', href: 'https://github.com/fcortesnila/phone-book', secondary: true },
    ],
    visual: 'contacts',
  },
  {
    number: '06',
    slug: 'basic-phone-directory-api',
    group: 'more-projects',
    category: 'BACKEND API & AGENT PROTOTYPE',
    title: 'Basic Phone Directory API',
    description: 'A FastAPI phone directory with list, get, create, PATCH, and delete endpoints, plus an optional OpenAI-backed agent that answers questions and prepares create/update proposals for explicit confirmation. Agent routes require a bearer token, and sharing directory data with OpenAI is opt-in. Core directory routes are unauthenticated and storage is in memory, so this is a local demo for synthetic data—not safe for public exposure or real personal data.',
    purpose: 'A phone-directory API with an optional assistant for questions and proposed updates.',
    implemented: 'List/get/create/PATCH/delete endpoints and agent proposals requiring confirmation. Agent access is token-protected; core routes are unauthenticated and storage is in memory, so use synthetic data only.',
    keyTechnologies: ['Python', 'FastAPI', 'OpenAI API', 'pytest'],
    details: [
      {
        heading: 'Directory endpoints',
        body: 'The FastAPI service provides list, get, create, PATCH, and delete operations for a phone directory. Automated tests and a GitHub Actions workflow are part of the project.',
      },
      {
        heading: 'An optional agent workflow',
        body: 'An optional OpenAI-backed agent can answer questions and prepare create or update proposals. Changes require explicit confirmation. Agent routes require a bearer token, and sending directory data to OpenAI is opt-in.',
      },
      {
        heading: 'Important deployment limits',
        body: 'Core directory routes are unauthenticated and data is held in memory. This is a local prototype for synthetic data—not a service to expose publicly or use with real personal information.',
      },
    ],
    technologies: ['Python', 'FastAPI', 'OpenAI API', 'pytest', 'Docker', 'GitHub Actions'],
    links: [
      { label: 'Code', href: 'https://github.com/fcortesnila/basic-api' },
      { label: 'Passing test run', href: 'https://github.com/fcortesnila/basic-api/actions/runs/40998575101', secondary: true },
    ],
    visual: 'api',
  },
  {
    number: '05',
    slug: 'tic-tac-toe-vue',
    group: 'interactive-demo',
    category: 'VUE BROWSER GAME',
    title: 'Tic Tac Toe in Vue',
    description: 'A responsive Tic Tac Toe browser game built with Vue 3, Vite, and Tailwind CSS. Players take turns on an accessible game board, with win and draw detection and a replay option.',
    purpose: 'A quick, two-player Tic Tac Toe game in the browser.',
    implemented: 'Turn tracking, win/draw detection, accessible cell labels, live game status, and replay after a completed game. Deployed to GitHub Pages.',
    keyTechnologies: ['Vue 3', 'Vite', 'Tailwind CSS', 'GitHub Actions'],
    details: [
      {
        heading: 'Play a complete game',
        body: 'Players alternate X and O on a nine-cell board. The game detects winning lines and draws, announces turn and result updates, and offers a replay button once a game ends.',
      },
      {
        heading: 'Built and deployed with Vue',
        body: 'The app uses Vue 3 with Vite and Tailwind CSS. GitHub Actions builds the site and deploys it to GitHub Pages when changes are pushed to the master branch.',
      },
    ],
    technologies: ['Vue 3', 'Vite', 'Tailwind CSS', 'pnpm', 'GitHub Actions'],
    links: [
      { label: 'Demo', href: 'https://fcortesnila.github.io/ticTacToc/' },
      { label: 'Code', href: 'https://github.com/fcortesnila/ticTacToc', secondary: true },
    ],
    visual: 'game',
  },
  {
    number: '03',
    slug: 'fastapi-rag-api',
    group: 'case-study',
    category: 'RETRIEVAL-AUGMENTED GENERATION API',
    title: 'FastAPI RAG API',
    description: 'A small FastAPI service that indexes text in a local ChromaDB collection and answers questions with relevant passages. Run it locally or with Docker Compose; responses include retrieved source chunks and metadata so answers can be inspected and grounded in source material.',
    purpose: 'A retrieval-augmented API for answering questions using an indexed text collection.',
    implemented: 'Document ingestion, ChromaDB retrieval, and generated answers with source chunks and metadata; runs locally or through Docker Compose.',
    keyTechnologies: ['Python', 'FastAPI', 'ChromaDB', 'OpenAI API'],
    designNote: 'Uses a direct FastAPI, OpenAI, and ChromaDB pipeline rather than a RAG framework.',
    details: [
      {
        heading: 'Ingest, retrieve, and answer',
        body: 'The API accepts documents for indexing through /ingest and questions through /query. It embeds documents and questions, retrieves nearby chunks from ChromaDB, then supplies those passages as context to the language model.',
      },
      {
        heading: 'Answers with inspectable sources',
        body: 'Query responses include both a generated answer and a sources array with the retrieved text and metadata. The implementation uses a direct FastAPI, OpenAI, and ChromaDB pipeline rather than a RAG framework.',
      },
      {
        heading: 'Local and containerized setup',
        body: 'Run the service directly with Python or build it with Docker Compose. Compose exposes the API on port 8000 and stores ChromaDB data in a named volume, preserving the indexed collection across container restarts.',
      },
      {
        heading: 'Test coverage',
        body: 'Tests mock the OpenAI and ChromaDB operations and cover indexing metadata, retrieval options, context passed to generation, response validation, and empty-query validation without making network calls.',
      },
      {
        heading: 'API key behavior',
        body: 'The service can start without an OpenAI API key, but /ingest and /query return a clear 503 error until one is configured.',
      },
    ],
    technologies: ['Python', 'FastAPI', 'OpenAI API', 'ChromaDB', 'Docker Compose', 'pytest'],
    links: [{ label: 'Code', href: 'https://github.com/fcortesnila/rag-api' }],
    visual: 'rag',
  },
  {
    number: '02',
    slug: 'scoop',
    group: 'case-study',
    category: 'ICE CREAM TRUCK ORDERING & OPERATIONS',
    title: 'Scoop',
    description: 'A full-stack starter for ice-cream truck sales, combining a customer ordering experience with operator tools for orders, inventory, and truck stops. It uses Google sign-in and MariaDB-backed services, with optional AI-powered recommendations.',
    purpose: 'A mobile-first ordering and operations app for an ice-cream truck.',
    implemented: 'Flavor browsing, cart and order status, plus operator order and stop workflows, daily summaries, and inventory insights. Optional AI recommendations complement non-AI alerts; this is a starter, not a deployed service.',
    keyTechnologies: ['React', 'Spring Boot', 'MariaDB', 'Docker Compose', 'Google OAuth', 'AI'],
    designNote: 'Core inventory alerts remain available when optional AI recommendations are off.',
    details: [
      {
        heading: 'Customer ordering flow',
        body: 'Customers can browse flavors, build a cart, place orders, and check order status through a mobile-first React app backed by a Spring Boot API.',
      },
      {
        heading: 'Tools for truck operators',
        body: 'Operator features include an order queue, walk-up orders, daily sales summaries, inventory alerts, and truck-stop management. Verified operator access is controlled by a configured email allow-list.',
      },
      {
        heading: 'A containerized full-stack setup',
        body: 'Docker Compose runs the React/Vite web app, Java 21 and Spring Boot 3 API, and MariaDB. Flyway manages the schema and starter data; the repository also includes unit tests and MariaDB integration tests.',
      },
      {
        heading: 'Optional AI recommendations',
        body: 'AI-powered inventory and route recommendations are optional and can be enabled with the IA_API_KEY environment variable. Numeric inventory alerts and historical route suggestions remain available without it.',
      },
      {
        heading: 'Starter project scope',
        body: 'This repository is a software starter, not a deployed ordering service. Local development uses Google OAuth configuration, and the optional demo login is intended only for development.',
      },
    ],
    technologies: ['React', 'Vite', 'Java 21', 'Spring Boot 3', 'MariaDB', 'Flyway', 'Docker Compose', 'Google OAuth', 'AI'],
    links: [{ label: 'Code', href: 'https://github.com/fcortesnila/scoop' }],
    visual: 'scoop',
  },
]
