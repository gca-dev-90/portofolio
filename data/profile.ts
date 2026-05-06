export type StackRow = {
  label: string;
  items: string[];
};

export type ExperienceRow = {
  year: string;
  company: string;
  role: string;
  note: string;
};

export const profile = {
  name: "George C Angheluta",
  monogram: "Angheluta",
  role: "Web Developer",
  location: "Gravesend, Kent, UK",
  yearRange: "2024–2026",
  siteUrl: "https://george-angheluta.dev",
  pitch:
    "Computer Science student building practical web solutions with a focus on usability, problem-solving, and real-world impact.",
  bio: [
    "Second-year Computer Science student at Southampton Solent University. The focus is applied: delivering products that work for real users, not just satisfying coursework criteria. Work to date includes two live client websites (a vehicle diagnostics provider and a local plumbing business), each built from brief to deployment, covering layout, responsive design, contact routing, and basic SEO. Stack across these projects: HTML, CSS, JavaScript, TypeScript, React, Next.js, Python, SQL, and Vercel.",
    "Looking for a placement or junior web role with access to production systems and experienced engineers, where code gets reviewed, requirements change, and edge cases matter. Current gaps being actively closed: backend architecture patterns, automated testing, and database-backed application development."
  ],
  education: {
    institution: "Southampton Solent University",
    qualification: "BSc (Hons) Computer Science"
  },
  availability:
    "open to placements, junior web roles, freelance websites, and practical software collaborations",
  links: {
    email: "georgecristinelangheluta@gmail.com",
    emailHref: "https://mail.google.com/mail/?view=cm&to=georgecristinelangheluta@gmail.com",
    githubHref: "https://github.com/gca-dev-90",
    linkedinHref: "https://www.linkedin.com/in/george-angheluta-42a6981a3",
    resumeHref: "/resume.pdf"
  }
} as const;

export const stackRows: StackRow[] = [
  {
    label: "Primary",
    items: ["TypeScript", "JavaScript", "Python", "SQL"]
  },
  {
    label: "Frontend",
    items: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS"]
  },
  {
    label: "Backend",
    items: ["Node.js", "Express.js", "SQLite", "REST APIs"]
  },
  {
    label: "Infra",
    items: ["Vercel", "Git", "GitHub", "VS Code"]
  },
  {
    label: "Learning",
    items: ["PostgreSQL", "Jest", "Docker"]
  }
];

export const experienceRows: ExperienceRow[] = [
  {
    year: "2023–Present",
    company: "Southampton Solent University",
    role: "BSc (Hons) Computer Science",
    note: "Coursework across programming, databases, software design, and web development."
  },
  {
    year: "2024–2026",
    company: "Freelance client work",
    role: "Web Developer",
    note: "Designed and deployed live websites for small service businesses."
  },
  {
    year: "2025–Present",
    company: "Personal projects",
    role: "Solo developer",
    note: "Prototyping practical web tools, database-backed features, and deployment flows."
  }
];
