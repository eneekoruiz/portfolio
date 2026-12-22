import type { Metadata } from "next";
import { getLocale } from "../i18n/server";
import { CvFrame } from "./CvFrame";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getLocale();
  return { title: "CV", description: t.about.text, alternates: { canonical: "/curriculum" } };
}

export default function CurriculumPage() {
  return <CvFrame />;
}
