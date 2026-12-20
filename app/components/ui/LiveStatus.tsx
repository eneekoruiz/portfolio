"use client";

import { useEffect, useState } from "react";
import { MapPin, Clock } from "lucide-react";

const fmt = () =>
  new Intl.DateTimeFormat("es-ES", {
    timeZone: "Europe/Madrid",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());

export function LiveStatus({ label }: { label: string }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    setTime(fmt());

    let intervalId: NodeJS.Timeout;
    const delay = 60_000 - (Date.now() % 60_000);
    const firstTick = setTimeout(() => {
      setTime(fmt());
      intervalId = setInterval(() => setTime(fmt()), 60_000);
    }, delay);

    return () => {
      clearTimeout(firstTick);
      if (intervalId) clearInterval(intervalId);
    };
  }, []);

  return (
    <div className="inline-flex h-10 min-w-0 items-center gap-[.45rem] whitespace-nowrap text-[13px] font-semibold px-4 rounded-full bg-black/5 dark:bg-white/[0.04] border border-black/[.06] dark:border-white/10 text-lead w-fit tracking-[.02em]">
      {/* The green dot says "available" on its own; the word joins it
          where there is room, so status and LAB keep to one line. */}
      <span className="w-[7px] h-[7px] rounded-full bg-[#34c759] shadow-[0_0_7px_#34c759] shrink-0" aria-hidden="true" />
      <span className="sr-only sm:not-sr-only text-[#156525] dark:text-[#4ade80] font-bold">
        {label}
      </span>
      <span className="hidden sm:inline" aria-hidden="true">·</span>
      <MapPin size={12} aria-hidden="true" className="shrink-0" />
      <span>Donostia</span>
      {time && (
        <>
          <span aria-hidden="true">·</span>
          <Clock size={12} aria-hidden="true" className="shrink-0" />
          <span>{time}</span>
        </>
      )}
    </div>
  );
}
