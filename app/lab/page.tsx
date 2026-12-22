import type { Metadata } from "next";
import { getLocale } from "../i18n/server";
import { SandLab } from "./SandLab";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getLocale();
  return { title: t.about.play, description: t.lab.hint, alternates: { canonical: "/lab" } };
}

export default function LabPage() {
  return <SandLab />;
}
