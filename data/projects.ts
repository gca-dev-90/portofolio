export type ProjectLink = {
  label: "Live" | "Repo" | "Case study";
  href: string;
};

export type Project = {
  number: string;
  title: string;
  year: string;
  role: string;
  stack: string[];
  problem: string;
  approach: string;
  outcome: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    blurDataURL: string;
  };
  links: ProjectLink[];
};

const darkBlur =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 10'%3E%3Crect width='16' height='10' fill='%230E0E0E'/%3E%3Crect x='1' y='1' width='14' height='8' fill='%23F4F1EA' opacity='.18'/%3E%3C/svg%3E";

const creamBlur =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 10'%3E%3Crect width='16' height='10' fill='%23F4F1EA'/%3E%3Crect x='1' y='1' width='14' height='8' fill='%230E0E0E' opacity='.12'/%3E%3C/svg%3E";

export const projects: Project[] = [
  {
    number: "01",
    title: "Programming & Coding Solutions",
    year: "2025",
    role: "Solo build / Freelance web developer",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    problem:
      "A vehicle diagnostics and ECU programming business needed a public website that could explain technical services without forcing customers to understand automotive fault codes first.",
    approach:
      "I structured the site around service intent: AdBlue and SCR faults, NOx sensor faults, EGR failures, diagnostics, ECU programming, and regional coverage. The page flow moves from symptom-level content into evidence blocks, service areas, and a quote path that works on mobile.",
    outcome:
      "Delivered a live website for a Gravesend-based automotive diagnostics provider with service content, contact routing, and regional coverage for Kent, Essex, and London.",
    image: {
      src: "/projects/progandcod.png",
      alt: "Editorial interface study for the Programming and Coding Solutions website",
      width: 1600,
      height: 1000,
      blurDataURL: darkBlur
    },
    links: [
      { label: "Live", href: "https://www.progandcod.com" }
    ]
  },
  {
    number: "02",
    title: "Peachy Plumbers",
    year: "2025",
    role: "Solo build / Freelance web developer",
    stack: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    problem:
      "A local plumbing business needed a direct service website for emergency call-outs, boiler repair, leak detection, and transparent pricing across Gravesend and Kent.",
    approach:
      "I built the content around urgent homeowner tasks: call, diagnose, fix. The page gives the phone number immediate priority, then supports trust with service categories, pricing anchors, reviews, FAQs, and a quote route that keeps the copy short on small screens.",
    outcome:
      "Designed and deployed a live local-service website with emergency messaging, pricing sections, review proof, FAQs, and a clear contact path.",
    image: {
      src: "/projects/peachyplumbers.png",
      alt: "Responsive page composition for the Peachy Plumbers website",
      width: 1600,
      height: 1000,
      blurDataURL: creamBlur
    },
    links: [
      { label: "Live", href: "https://www.peachyplumbers.com" }
    ]
  },
  {
    number: "03",
    title: "Taste Buds Cooking School",
    year: "2025",
    role: "Solo build / Demo project",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    problem:
      "A culinary school needed a marketing website that could present courses, instructors, and student outcomes clearly — without overwhelming visitors before they had a reason to commit.",
    approach:
      "Built around progressive trust: hero section draws visitors in, followed by class listings, chef profiles, a photo gallery, and testimonials that build confidence in sequence. Layout keeps food photography central throughout.",
    outcome:
      "Delivered a full multi-section marketing site covering six course categories, instructor profiles, gallery, testimonials, and newsletter signup.",
    image: {
      src: "/projects/delivery-system.svg",
      alt: "Taste Buds Cooking School website preview",
      width: 1600,
      height: 1000,
      blurDataURL: creamBlur
    },
    links: [
      { label: "Live", href: "https://cooking-school-demo.vercel.app/" }
    ]
  },
  {
    number: "04",
    title: "Holiday Party Invitation",
    year: "2025",
    role: "Solo build / Demo project",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    problem:
      "An event organiser needed a single-page invitation site to announce a holiday party, communicate venue and timing, and collect RSVPs — without relying on a third-party form service.",
    approach:
      "Minimal, focused layout. Event details lead — date, time, venue — with an RSVP form kept short and accessible on mobile. Anchor navigation keeps the single page easy to move through.",
    outcome:
      "Built and deployed a lightweight event invitation page with RSVP form, venue details, and clear visual hierarchy for a holiday celebration in Gravesend.",
    image: {
      src: "/projects/delivery-system.svg",
      alt: "Holiday Party Invitation website preview",
      width: 1600,
      height: 1000,
      blurDataURL: darkBlur
    },
    links: [
      { label: "Live", href: "https://holiday-party-demo.vercel.app/" }
    ]
  }
];
