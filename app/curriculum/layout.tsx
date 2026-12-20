import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Currículum",
  description: "Currículum de Eneko Ruiz Mollón, desarrollador full stack (React, TypeScript, Node.js): experiencia, proyectos, habilidades y formación.",
  alternates: { canonical: "/curriculum" },
};

export default function CurriculumLayout({ children }: { children: React.ReactNode }) {
  return children;
}
