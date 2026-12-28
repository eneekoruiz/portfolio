import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isProjectId, PROJECTS } from "../../data/showcase";
import { getLocale } from "../../i18n/server";
import { projectName } from "../../lib/project-name";
import { CaseStudy } from "./CaseStudy";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  if (!isProjectId(id)) return {};
  const { t } = await getLocale();
  const { media } = PROJECTS[id];
  const name = projectName(id, t);
  const description = t.cases[id].line;
  const url = `/work/${id}`;
  const images = [media ? `/projects/${id}.jpg` : "/og.jpg"];
  return {
    title: name,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${name} · Eneko Ruiz`, description, url, images },
    twitter: { card: "summary_large_image", title: `${name} · Eneko Ruiz`, description, images },
  };
}

export default async function WorkPage({ params }: Props) {
  const { id } = await params;
  if (!isProjectId(id)) notFound();
  return <CaseStudy id={id} />;
}
