import Image from "next/image";
import { PROJECTS, type ProjectId } from "../../data/showcase";
import { SNIPPETS } from "../../data/snippets";
import { Code } from "./Code";

/** When its pictures come: near the screen, ahead of time, or with the page. */
const LOADING = {
  lazy: { loading: "lazy" },
  soon: { loading: "eager", fetchPriority: "low" },
  now: { loading: "eager", fetchPriority: "high", decoding: "sync" },
} as const;

/**
 * The product itself, standing in space: its screen on a computer and, in
 * front, on a phone (only the phone on small screens). The card and the case
 * study show the same object with the same two files, so one can turn into
 * the other without a blink.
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
  const { media } = PROJECTS[id];
  return (
    <div className="stage" data-code={media ? undefined : ""}>
      <div className="stage-scene">
        {media && <div className="window-body" />}
        <div className="stage-window">
          {media ? (
            <Image
              src={`/projects/${id}.jpg`}
              alt=""
              width={1440}
              height={900}
              sizes={small ? "(max-width: 899px) 1px, 600px" : "(max-width: 899px) 1px, 1120px"}
              draggable={false}
              {...LOADING[load]}
            />
          ) : (
            <Code text={SNIPPETS[id]} />
          )}
        </div>
        {media && (
          <div className="stage-phone">
            <div className="phone-body" />
            <div className="phone-body" />
            <div className="phone-face">
              <Image
                src={`/projects/${id}-mobile.jpg`}
                alt=""
                width={585}
                height={1266}
                sizes={small ? "(max-width: 899px) 40vw, 160px" : "(max-width: 899px) 70vw, 260px"}
                draggable={false}
                {...LOADING[load]}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
