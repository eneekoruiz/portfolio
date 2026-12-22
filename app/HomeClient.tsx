"use client";

import dynamic from "next/dynamic";
import { memo, useCallback, useEffect, useLayoutEffect, useState } from "react";
import { useIntro } from "./components/IntroProvider";
import { CinematicOverture } from "./components/motion/CinematicOverture";
import { MobileMenu } from "./components/navigation/MobileMenu";
import { Navbar } from "./components/navigation/Navbar";
import { About } from "./components/sections/About";
import { Contact } from "./components/sections/Contact";
import { Experience } from "./components/sections/Experience";
import { GitHubActivity } from "./components/sections/GitHubActivity";
import { Hero } from "./components/sections/Hero";
import { Projects } from "./components/sections/Projects";
import { Skills } from "./components/sections/Skills";
import { getReturnPoint, setReturnPoint } from "./lib/return-point";

const SearchDialog = dynamic(
  () => import("./components/navigation/SearchDialog").then((m) => m.SearchDialog),
  { ssr: false },
);

/** Everything under the bar. Opening a menu or the search never renders it again. */
const Page = memo(function Page({ intro }: { intro: boolean }) {
  return (
    <main id="main-content">
      <Hero intro={intro} />
      <Projects />
      <GitHubActivity />
      <Experience />
      <About />
      <Skills />
      <Contact />
    </main>
  );
});

/**
 * Back from a case study: the page opens where it was left. The sections have
 * already brought the right project to the front (they read it first).
 */
function useReturnPoint() {
  useLayoutEffect(() => {
    const point = getReturnPoint();
    if (!point) return;
    setReturnPoint(null);
    if (point.scrollY !== null) window.scrollTo({ top: point.scrollY, behavior: "instant" });
    else
      document
        .querySelector(`[data-project-card="${point.id}"]`)
        ?.scrollIntoView({ block: "center", behavior: "instant" });
  }, []);
}

export default function HomeClient() {
  const { playing, finish } = useIntro();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  useReturnPoint();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k") return;
      event.preventDefault();
      setMenu(false);
      setSearch((open) => !open);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openMenu = useCallback(() => setMenu(true), []);
  const closeMenu = useCallback(() => setMenu(false), []);
  const openSearch = useCallback(() => setSearch(true), []);
  const closeSearch = useCallback(() => setSearch(false), []);

  return (
    <>
      <Navbar intro={playing} onMenu={openMenu} onSearch={openSearch} />
      {playing && <CinematicOverture onComplete={finish} />}
      <Page intro={playing} />
      <MobileMenu open={menu} onClose={closeMenu} />
      {search && <SearchDialog onClose={closeSearch} />}
    </>
  );
}
