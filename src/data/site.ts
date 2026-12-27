/**
 * Everything personal lives here.
 * A value of `null` shows a clearly marked placeholder on the site.
 */
export const site = {
  name: "S Anil",
  degree: "B.Tech Computer Science & Engineering Student",
  roles: "Aspiring Software Developer | Web Developer | Tech Enthusiast",
  tagline: "Building skills, creating projects, and exploring technology.",
  description:
    "Portfolio of Anil, a second-year B.Tech Computer Science and Engineering student and aspiring software developer.",
  profileImage: "/profile.png",
  resume: "/resume.pdf" as string | null,
  links: {
    /** Example: "https://github.com/sanil0309" */
    github: null as string | null,
    /** Example: "https://www.linkedin.com/in/s-anil-99b7a0431" */
    linkedin: null as string | null,
    /** Example: "sanil863980@gmail.com" */
    email: null as string | null,
  },
};

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT || null;

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "learning", label: "Learning" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "goals", label: "Goals" },
  { id: "contact", label: "Contact" },
] as const;
