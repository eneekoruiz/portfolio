/**
 * One lock for the page behind the overlays: the first one that opens takes
 * the scroll away and the last one to close gives it back.
 *
 * It is taken from the root: on `body`, `overflow` would make it a scroller
 * of its own, which lets go of everything sticky and of the animations tied
 * to the scroll. Nothing here is inherited either (`touch-action` is, in
 * effect), or the whole page would be restyled each time a panel opens: the
 * overlays keep the fingers off the page themselves (globals.css).
 */
const locks = new Set<symbol>();

/** Something covers the page: the canvases under it can rest. */
export const isOverlayOpen = () => locks.size > 0;

const tell = () => window.dispatchEvent(new Event("portfolio-overlay-changed"));

export function lockScroll() {
  const lock = Symbol("overlay");
  const root = document.documentElement;
  if (!locks.size) {
    // The room of the scrollbar stays, so nothing moves sideways.
    const gutter = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    if (gutter > 0) document.body.style.paddingRight = `${gutter}px`;
  }
  locks.add(lock);
  tell();
  return () => {
    if (!locks.delete(lock)) return;
    if (!locks.size) {
      root.style.removeProperty("overflow");
      document.body.style.removeProperty("padding-right");
    }
    tell();
  };
}
