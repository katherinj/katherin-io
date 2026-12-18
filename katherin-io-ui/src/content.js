// All of the site's copy lives here, so text edits don't require touching components.

export const LINKS = {
  email: "katherinmjimenezp@gmail.com",
  linkedin: "https://www.linkedin.com/in/katherin-jimenez-2a7876220/",
  github: "https://github.com/katherinj",
  resume: "/resume.pdf",
};

// The spinning badge next to the photo picks a few of these at random on every page load.
// Keep names short (the ring only fits ~36 characters).
export const BADGE_TOOLS = [
  "Java",
  "TypeScript",
  "React",
  "Spring",
  "Playwright",
  "Python",
  "SQL",
  "Node",
  "Postgres",
  "Cucumber",
  "Next.js",
  "AWS",
  "Maven",
  "Git",
  "Flutter",
];

export const NOW = {
  title: "Software Engineer @ Capgemini",
  points: [
    "Shipping full-stack features (React + Spring Boot) for internal knowledge-transfer tools",
    "Building automated test suites in Java, Cucumber, Maven & Playwright, running in a Harness CI/CD pipeline",
    "Designing MCP servers and LLM-powered tooling for AI-assisted development",
  ],
  projectsBlurb:
    "Launching Double Dat, a double-dating app, on February 1, 2027. Also in progress: a pharmacy-tech study app, a civic transparency app, and an AI learning tracker.",
};

// The headline project, shown right after the intro.
// When the app launches: update `note` and the last milestone (when + done: true).
export const FEATURED = {
  name: "Double Dat",
  note: "launching February 1!",
  site: { label: "doubledat.co", href: "https://doubledat.co/" },
  code: "https://github.com/katherinj/doubledat",
  image: "/doubledat.webp",
  imageAlt:
    "The Double Dat website: “Connections come in pairs”, a waitlist form, and the app on a phone",
  pitch:
    "A dating app you join with a friend. The two of you form a duo, match with another duo, and go on a double date. I’m building all of it: the iOS and Android app, the backend, and the website.",
  points: [
    "Matching works on all four people: you only see duos where at least one pairing fits everyone, and your friend gets 24 hours to veto a like.",
    "Privacy is enforced in the database, with Postgres row-level security and sensitive fields kept in a private schema.",
    "Every change runs through CI: migrations, 500+ database checks, Flutter and website tests, and a secret scan.",
  ],
  stack: ["Flutter", "Dart", "Supabase", "PostgreSQL", "React", "TypeScript", "GitHub Actions"],
  milestones: [
    { when: "live now", label: "Website", done: true },
    { when: "open now", label: "Waitlist", done: true },
    { when: "february 1, 2027", label: "App launch on iOS & Android", done: false },
  ],
};

// color: one of "lav" | "pink" | "blue" | "mint"
export const EXPERIENCE = [
  {
    company: "Capgemini",
    role: "Software Engineer",
    where: "New York, NY · Full-time",
    when: "Mar 2026 – now",
    current: true,
    color: "lav",
    lede: "Internal tools + AI-assisted automation for engineering & QA teams.",
    bullets: [
      "Full-stack developer on a knowledge-transfer platform (React front end, Java 17 / Spring Boot REST API) that generates system understanding documents, quizzes, and training material, so managers can confirm new hires have actually absorbed how a project works.",
      "Built a dependency upgrade tool that bumps project packages automatically, then uses an LLM to write a report on what upgraded cleanly, what failed, and what to do next.",
      "Designed and implemented an MCP server that exposes internal tools and services to AI assistants, giving teams across projects one shared integration point for AI-assisted development.",
      "Built automated QA suites in Java with Cucumber/Gherkin, Maven, and Playwright, running in a Harness CI/CD pipeline, turning requirements into readable BDD scenarios and replacing manual regression passes.",
      "Work with engineering and QA to find the slow, manual parts of their workflows and replace them with AI-driven automation.",
    ],
    stack: [
      "java17",
      "springboot",
      "react",
      "cucumber",
      "maven",
      "playwright",
      "harness",
      "mcp",
      "llms",
    ],
  },
  {
    company: "Workday",
    role: "Software Application Development Engineer Intern",
    where: "Atlanta, GA · On-site · Federal HR team",
    when: "May – Aug 2023",
    color: "pink",
    bullets: [
      "Owned a feature for the Federal HR team that securely captures employee data and generates compliant federal PDF forms, with a focus on data integrity.",
      "Co-wrote the Technical Design Document: specs, system architecture, UML diagrams, and the test plan.",
      "Learned Workday’s proprietary Java-based, object-oriented language and used it to build and test production features.",
      "Used JavaScript inside BIRT reports to auto-size form fields, so long or irregular data still rendered cleanly on official forms.",
      "Delivered a personal epic plus a steady run of Jira tickets as part of an Agile Scrum team.",
    ],
    stack: ["workday-oop", "birt", "javascript", "jira", "scrum"],
  },
  {
    company: "Netflix Pathways",
    role: "Backend Engineer Fellow",
    where: "Remote · 12-week fellowship",
    when: "Jan – Apr 2023",
    color: "blue",
    bullets: [
      "Selected for a 12-week, Netflix-sponsored backend engineering fellowship.",
      "Built and deployed several Spring Boot microservices designed around modularity, performance, and scale.",
      "Worked test-first (TDD) with Git and CI/CD, using SQL, Spring Data JPA, and REST APIs.",
      "Connected services to AWS and added structured logging, error handling, and data persistence.",
    ],
    stack: ["java", "springboot", "jpa", "sql", "aws", "tdd"],
  },
  {
    company: "CodePath × Workday",
    role: "Full Stack Software Development Intern",
    where: "Remote · 1 of 35 from 1,800+ applicants",
    when: "Jun – Aug 2022",
    color: "mint",
    bullets: [
      "One of 35 interns chosen from 1,800+ applicants for a full-stack program run by CodePath and Workday.",
      "Built TrackerMax, a PERN-stack bug tracker, on a 3-person Agile team, taking it from wireframes, user stories, and database schema through auth, CRUD, and issue categorization.",
      "Shipped weekly to Heroku and Surge, and worked in a branch-and-PR Git flow with code review.",
      "Mentored by senior Workday engineers; presented the final MVP to them at Demo Day.",
    ],
    stack: ["postgresql", "express", "react", "node"],
  },
];

export const PROJECTS = [
  {
    title: "TrackerMax",
    url: "tracker-max.surge.sh",
    image: "/trackermax.gif",
    description:
      "A bug tracker for small teams: create projects, file and assign issues, and follow them through to done.",
    stack: ["React", "TypeScript", "Express", "PostgreSQL"],
    live: { label: "live", href: "https://tracker-max.surge.sh/" },
    code: "https://github.com/Codepath-SITE-Workday9/BugTracker",
    color: "lav",
  },
  {
    title: "Word Cloud",
    url: "katherinj.github.io/DataVisualization",
    image: "/wordcloud.gif",
    description:
      "Paste in any text and D3 lays it out as a word cloud, with each word sized by how often it appears.",
    stack: ["React", "D3"],
    live: {
      label: "live",
      href: "https://katherinj.github.io/DataVisualization/assignment4/",
    },
    code: "https://github.com/katherinj/DataVisualization/tree/main/assignment4",
    color: "blue",
  },
  {
    title: "Light & Sound Memory",
    url: "vigorous-thunder-wash.glitch.me",
    image: "/memorygame.gif",
    description:
      "A Simon-style game: watch the pattern of lights and tones, then play it back. Plain JavaScript, no libraries.",
    stack: ["JavaScript", "HTML", "CSS"],
    live: { label: "play", href: "https://vigorous-thunder-wash.glitch.me/" },
    code: "https://github.com/katherinj/light-sound-memory-game",
    color: "pink",
  },
];

export const STAGES = ["planning", "building", "beta", "launch"];

// stage: index into STAGES (0 = planning)
export const IN_PROGRESS = [
  {
    name: "PharmaMind",
    url: "localhost · pharmamind",
    image: "/pharmamind.gif",
    code: "https://github.com/PharmaMind-rx/PharmaMind",
    tag: "pharmacy-tech study app",
    color: "pink",
    stage: 1,
    concept:
      "A pharmacology study app for PTCB exam prep. Flashcards, auto-generated quizzes, and brand/generic matching games, with mastery tracked per drug and per field (brand, class, side effects, interactions) so you know exactly what you still don’t know.",
    status:
      "flashcards, quizzes, matching, Firebase sign-in (email + Google), and a personal mastery dashboard all work. Next up: more drug content and a public beta.",
    stack: ["React 19", "TypeScript", "Tailwind", "Firebase", "Firestore"],
  },
  {
    name: "HillTally",
    url: "localhost · hilltally",
    image: "/hilltally.gif",
    code: "https://github.com/katherinj/hill-tally",
    tag: "civic transparency app",
    color: "blue",
    stage: 1,
    concept:
      "One place to see what your representatives actually do: profiles, sponsored bills, votes, campaign finance, and stock-trade disclosures, pulled from public sources like Congress.gov and turned into something readable.",
    status:
      "Sprint 1 is done. Politician profiles are served from PostgreSQL through a REST API, and the Congress.gov connection is live (2,689 members available). Next: an ingestion pipeline to sync every member, bill, and vote.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Congress.gov API"],
  },
  {
    name: "Kayve",
    url: "localhost · kayve",
    image: "/kayve.gif",
    code: "https://github.com/katherinj/kayve",
    tag: "AI learning tracker",
    color: "lav",
    stage: 0,
    concept:
      "Learn something new, explain it back to an AI agent in your own words, and get honest feedback on what you got right, missed, or misunderstood. Kayve builds your knowledge bank for you, with no notebooks, folders, or flashcards to make, and keeps track of what to practice next and how your understanding grows over time.",
    status:
      "early planning and architecture design, mapping out the agent’s feedback loop and how the knowledge bank stores concepts, gaps, and progress. The long game: a full personal knowledge and intellectual-history platform.",
    stack: ["AI agents", "LLM feedback", "knowledge modeling"],
  },
];

// tint: background tint for that row of keys
export const TOOLBOX = [
  {
    label: "languages",
    tint: "lav-l",
    keys: [
      [
        "Java",
        "Capgemini (Spring Boot APIs + Java 17 test suites), Netflix Pathways microservices, Workday's Java-based language",
      ],
      ["TypeScript", "Double Dat’s website and edge functions, TrackerMax, PharmaMind, HillTally"],
      ["Dart", "The Double Dat mobile app"],
      ["JavaScript", "BIRT form logic at Workday, Word Cloud, the memory game"],
      ["Python", "Scripting and NJIT's AI / machine learning coursework"],
      ["SQL", "Netflix Pathways services, TrackerMax, HillTally"],
      ["HTML/CSS", "Every front end here, including this site"],
    ],
  },
  {
    label: "frameworks",
    tint: "pink-l",
    keys: [
      [
        "Spring Boot",
        "Knowledge-transfer API at Capgemini, microservices at Netflix Pathways",
      ],
      [
        "React",
        "Capgemini knowledge-transfer tool, TrackerMax, PharmaMind, Word Cloud",
      ],
      ["Flutter", "Double Dat, one codebase for iOS and Android"],
      ["Next.js", "HillTally"],
      [
        "Node.js",
        "TrackerMax's Express 5 API, the CodePath × Workday internship",
      ],
      ["Express", "TrackerMax's REST API"],
    ],
  },
  {
    label: "data",
    tint: "blue-l",
    keys: [
      ["PostgreSQL", "Double Dat (matching rules + row-level security), TrackerMax, HillTally"],
      ["Supabase", "Double Dat’s auth, database, realtime chat, and edge functions"],
      ["MySQL", "NJIT Database Design & Management"],
      ["MongoDB", "Document-store side projects"],
      ["Firebase", "PharmaMind (auth + per-field progress tracking)"],
    ],
  },
  {
    label: "testing",
    tint: "card",
    keys: [
      ["JUnit", "Spring Boot unit tests, test-first at Netflix Pathways"],
      ["Mockito", "Mocking dependencies in Spring Boot tests"],
      ["Cucumber", "BDD suites at Capgemini: requirements → Gherkin scenarios"],
      ["Playwright", "Browser automation suites at Capgemini"],
    ],
  },
  {
    label: "everything else",
    tint: "lav-l",
    keys: [
      ["Maven", "Builds and dependencies for the Capgemini test suites"],
      [
        "Harness",
        "CI/CD pipeline running the automated test suites at Capgemini",
      ],
      ["Git", "Everywhere. Branches, PRs, code review."],
      ["AWS", "Cloud integrations at Netflix Pathways"],
      [
        "MCP",
        "Built an MCP server connecting internal tools to AI assistants at Capgemini",
      ],
      [
        "LLMs",
        "Upgrade reports in the dependency tool, AI-assisted dev workflows",
      ],
    ],
  },
];

export const EDUCATION = {
  school: "New Jersey Institute of Technology",
  degree: "B.S. in Computer Science · 2022 – 2025",
  coursework:
    "Database Design & Management, Artificial Intelligence, Machine Learning, Advanced Data Structures & Algorithms, Intensive Programming in Linux, Computability, Android App Development, Cybersecurity",
};
