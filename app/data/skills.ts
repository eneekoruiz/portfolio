import { Cpu, Monitor, Server, Zap, type LucideIcon } from "lucide-react";

export interface SkillArea {
  /** Its name, in every language: an index of `t.skills.areas`. */
  label: number;
  icon: LucideIcon;
  /** The colour of its sand. */
  tone: string;
  /** What I work with most: it turns on the ring. */
  main: readonly string[];
  /** The rest of what I have used, in projects, the degree or the final project. */
  more: readonly string[];
}

export const SKILLS: readonly SkillArea[] = [
  {
    label: 1,
    icon: Monitor,
    tone: "#2c9a4b",
    main: ["TypeScript", "React", "Next.js", "Tailwind", "JavaScript", "HTML5", "CSS3"],
    more: [],
  },
  {
    label: 0,
    icon: Server,
    tone: "#3a7fd9",
    main: ["Node.js", "Express", "PostgreSQL", "Prisma", "Supabase", "Firebase"],
    more: ["Python", "Java", "Spring", "C/C++", "Rust", "MySQL", "SQLite", "MongoDB", "Redis"],
  },
  {
    label: 2,
    icon: Cpu,
    tone: "#c97506",
    main: ["GitHub Actions", "Docker", "CI/CD", "Vitest", "Playwright", "Vercel"],
    more: ["Git", "Linux", "Bash", "SSH", "Make"],
  },
  {
    label: 4,
    icon: Zap,
    tone: "#d1505c",
    main: ["PyTorch", "LangChain", "Hugging Face", "Vector DBs", "RAG", "Embeddings"],
    more: [],
  },
];
