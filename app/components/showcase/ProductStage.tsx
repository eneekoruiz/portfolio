import Image from "next/image";
import type { ReactNode } from "react";
import { PROJECTS, type Device, type ProjectId } from "../../data/showcase";
import { SNIPPETS } from "../../data/snippets";
import { Code } from "./Code";

/** When its pictures come: near the screen, ahead of time, or with the page. */
const LOADING = {
  lazy: { loading: "lazy" },
  soon: { loading: "eager", fetchPriority: "low" },
  now: { loading: "eager", fetchPriority: "high", decoding: "sync" },
} as const;

/** The captures of public/projects: how large they are, and how wide they are seen on each screen. */
const SHOTS = {
  wide: { width: 1440, height: 900, on: ["92vw", "930px", "460px"] },
  tall: { width: 800, height: 1280, on: ["74vw", "1px", "1px"] },
  phone: { width: 585, height: 1266, on: ["64vw", "300px", "160px"] },
} as const;

const BODY: Record<Device, (screen: ReactNode) => ReactNode> = {
  phone: (screen) => (
    <>
      <div className="phone-body" />
      <div className="phone-body" />
      <div className="phone-face">{screen}</div>
    </>
  ),
  tablet: (screen) => (
    <>
      <div className="tablet-body" />
      <div className="tablet-face">{screen}</div>
    </>
  ),
  laptop: (screen) => (
    <>
      <div className="laptop-back" />
      <div className="laptop-lid">{screen}</div>
      <div className="laptop-base">
        <div className="laptop-keys" />
        <div className="laptop-pad" />
      </div>
    </>
  ),
};

/**
 * The product itself, standing in space on what it is used on. Alone on a
 * small screen; on a large one, two of them: the phone stands in front of the
 * other. The card and the case study show the same object with the same
 * files, so one can turn into the other without a blink.
 */
export function ProductStage({
  id,
  small = false,
  load = "lazy",
}: {
  id: ProjectId;
  /** It only ever shows at tile size: ask for smaller files. */
  small?: boolean;
  load?: keyof typeof LOADING;
}) {
  const { media, devices } = PROJECTS[id];
  const [lead] = devices;
  // The large one goes first: it is behind.
  const order = devices.length > 1 && lead === "phone" && devices[1] !== "phone" ? [devices[1]!, lead] : devices;

  const shot = (file: string, shape: keyof typeof SHOTS, leads: boolean) => {
    const { width, height, on } = SHOTS[shape];
    return (
      <Image
        key={file}
        src={`/projects/${file}.jpg`}
        alt=""
        width={width}
        height={height}
        sizes={`(max-width: 899px) ${leads ? on[0] : "1px"}, ${on[small ? 2 : 1]}`}
        draggable={false}
        {...LOADING[load]}
      />
    );
  };

  return (
    <div className="stage" data-lead={lead}>
      <div className="stage-scene">
        {order.map((device, i) => {
          if (!device) return null;
          const second = device === "phone" && i > 0 && order[0] === "phone";
          const leads = device === lead && !second;
          return (
            <div key={i} className={device} data-leads={leads ? "" : undefined}>
              {BODY[device](
                <div className="screen">
                  {!media ? (
                    <Code text={SNIPPETS[id]} />
                  ) : device === "phone" ? (
                    shot(second ? `${id}-mobile-2` : `${id}-mobile`, "phone", leads)
                  ) : (
                    <>
                      {shot(id, "wide", leads && device === "laptop")}
                      {/* Upright, on a small screen. */}
                      {device === "tablet" && leads && shot(`${id}-tablet`, "tall", true)}
                    </>
                  )}
                </div>,
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
