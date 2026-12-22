"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { PROJECTS, type ProjectId } from "../../data/showcase";
import { plainClick } from "../../lib/plain-click";
import { LiveModal } from "./LiveModal";

const DemoContext = createContext<(id: ProjectId, from: Element | null) => void>(() => {});

/** Holds the one product that can be open over the page. */
export function DemoProvider({ children }: { children: ReactNode }) {
  const [demo, setDemo] = useState<{ id: ProjectId; origin: DOMRect | null } | null>(null);
  const open = useCallback(
    (id: ProjectId, from: Element | null) => setDemo({ id, origin: from?.getBoundingClientRect() ?? null }),
    [],
  );
  const close = useCallback(() => setDemo(null), []);
  return (
    <DemoContext.Provider value={open}>
      {children}
      {demo && <LiveModal {...demo} onClose={close} />}
    </DemoContext.Provider>
  );
}

/**
 * A link to the published product that opens it right here, growing out of
 * its picture if there is one near. With ⌘ or the middle button it is a link
 * like any other.
 */
export function DemoLink({ id, ...props }: { id: ProjectId } & Omit<ComponentPropsWithoutRef<"a">, "id" | "href">) {
  const open = useContext(DemoContext);
  const { site } = PROJECTS[id];
  if (!site) return null;
  return (
    <a
      {...props}
      href={site}
      onClick={(event) => {
        if (!plainClick(event)) return;
        event.preventDefault();
        open(id, event.currentTarget.closest(".project-card, .case-hero")?.querySelector(".stage") ?? null);
      }}
    />
  );
}
