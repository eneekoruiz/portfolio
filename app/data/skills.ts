import { Cpu, Monitor, Server, Zap, type LucideIcon } from "lucide-react";

export interface SkillArea {
  /** Its name, in every language: an index of `t.skills.areas`. */
  label: number;
  icon: LucideIcon;
  /** The colour of its sand. */
  tone: string;
  /** What I work with most. On the ring long names go next to short ones, so
      they never cover each other, not even on a phone. */
  main: readonly string[];
  /** The rest of what I have used, in projects, the degree or the final project. */
  more: readonly string[];
}

export const SKILLS: readonly SkillArea[] = [
  {
    label: 1,
    icon: Monitor,
    tone: "#2c9a4b",
    main: ["TypeScript", "React", "JavaScript", "Next.js", "Tailwind", "CSS3", "HTML5"],
    more: [],
  },
  {
    label: 0,
    icon: Server,
    tone: "#3a7fd9",
    main: ["Node.js", "PostgreSQL", "Express", "Supabase", "Prisma", "Firebase"],
    more: ["Python", "Java", "Spring", "C/C++", "Rust", "MySQL", "SQLite", "MongoDB", "Redis"],
  },
  {
    label: 2,
    icon: Cpu,
    tone: "#c97506",
    main: ["GitHub Actions", "CI/CD", "Playwright", "Docker", "Vercel", "Vitest"],
    more: ["Git", "Linux", "Bash", "SSH", "Make"],
  },
  {
    label: 3,
    icon: Zap,
    tone: "#d1505c",
    main: ["PyTorch", "Embeddings", "RAG", "Hugging Face", "Vector DBs", "LangChain"],
    more: [],
  },
];
