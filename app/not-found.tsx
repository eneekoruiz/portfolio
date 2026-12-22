import Link from "next/link";
import type { Metadata } from "next";
import { getLocale } from "./i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getLocale();
  return { title: t.lost.title, robots: { index: false } };
}

export default async function NotFound() {
  const { t } = await getLocale();
  return (
    <main id="main-content" className="lost">
      <p aria-hidden="true">404</p>
      <h1>{t.lost.title}</h1>
      <Link href="/" className="pill pill-ink">
        {t.lost.home}
      </Link>
    </main>
  );
}
