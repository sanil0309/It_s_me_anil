import type { BrandName } from "@/components/icons/brand-paths";

export const about = [
  "I am a second-year B.Tech Computer Science and Engineering student passionate about technology, programming, and software development.",
  "I enjoy learning new technologies, developing websites, exploring software solutions, and building practical projects.",
  "My goal is to become a skilled software engineer and contribute to innovative technology solutions.",
];

export type SkillId = Exclude<BrandName, "linkedin">;
export type Skill = { id: SkillId; name: string; color: string; note: string };

/** `note` describes the technology itself. It is not a proficiency claim. */
export const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: "Programming languages",
    skills: [
      { id: "c", name: "C", color: "#8fb4ff", note: "A pointer walks through memory one address at a time." },
      { id: "cpp", name: "C++", color: "#5aa2ff", note: "One class is the blueprint. Every object is built from it." },
      { id: "java", name: "Java", color: "#ff9f5a", note: "Compile once to bytecode, then run it on any platform." },
    ],
  },
  {
    title: "Web technologies",
    skills: [
      { id: "html", name: "HTML5", color: "#ff7a4d", note: "Elements nest inside elements to give a page its structure." },
      { id: "css", name: "CSS3", color: "#4d9dff", note: "The same boxes, given layout, shape and colour." },
      { id: "js", name: "JavaScript", color: "#ffdd3d", note: "A click fires an event, and the page responds." },
    ],
  },
  {
    title: "Developer tools",
    skills: [
      { id: "git", name: "Git", color: "#ff6b4d", note: "Work happens on a branch, then merges back into main." },
      { id: "github", name: "GitHub", color: "#e8eeff", note: "Commits are pushed to one shared repository." },
      { id: "vscode", name: "VS Code", color: "#3db2ff", note: "The editor suggests the rest of the line as you type." },
    ],
  },
];

export const interests = [
  "Software Development",
  "Frontend Development",
  "Backend Development",
  "Full-Stack Web Development",
  "Data Structures and Algorithms",
  "Problem Solving",
];

export const learning = [
  { branch: "languages", text: "Improving programming skills in C, C++ and Java." },
  { branch: "responsive-web", text: "Building responsive websites using HTML, CSS and JavaScript." },
  { branch: "backend", text: "Learning backend development." },
  { branch: "dsa", text: "Practicing Data Structures and Algorithms." },
  { branch: "real-world", text: "Exploring real-world software projects." },
];

export type Project = {
  id: "bank" | "login" | "portfolio" | "business";
  title: string;
  description: string;
  /** An empty list shows an "add the stack" placeholder. */
  stack: string[];
  /** Repository URL, or null for a placeholder. */
  github: string | null;
  /** Deployed URL, or null for a placeholder. */
  demo: string | null;
  /** Optional screenshot in /public/images, e.g. "/images/bank.png". Replaces the illustration. */
  image: string | null;
};

export const projects: Project[] = [
  {
    id: "bank",
    title: "Banking Management System",
    description: "A system for managing bank accounts and the transactions made on them.",
    stack: [],
    github: null,
    demo: null,
    image: null,
  },
  {
    id: "login",
    title: "Login and Registration System",
    description: "The account flow most applications start with: create an account, then sign in to it.",
    stack: [],
    github: null,
    demo: null,
    image: null,
  },
  {
    id: "portfolio",
    title: "Personal Portfolio Website",
    description: "This website, including the 3D workstation you can type on at the top of the page.",
    stack: ["Next.js", "TypeScript", "React Three Fiber", "Tailwind CSS"],
    github: null,
    demo: null,
    image: null,
  },
  {
    id: "business",
    title: "Responsive Business Websites",
    description: "Websites for businesses, with layouts that adapt from desktop screens to phones.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    github: null,
    demo: null,
    image: null,
  },
];

export const goals = [
  { short: "Engineer", text: "Become a professional Software Engineer." },
  { short: "Skills", text: "Develop strong technical and problem-solving skills." },
  { short: "Build", text: "Build innovative and useful software applications." },
  { short: "Open source", text: "Contribute to open-source projects." },
  { short: "Experience", text: "Gain practical development experience." },
];
