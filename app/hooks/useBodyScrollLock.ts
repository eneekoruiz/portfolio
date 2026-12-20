"use client";

import { useLayoutEffect } from "react";
import { lockBodyScroll } from "../lib/body-scroll-lock";

export function useBodyScrollLock(active: boolean) {
  useLayoutEffect(() => {
    // Menus and dialogs: scroll stops, motion is left alone (see
    // isMotionLocked). The canvases under them pause on their own.
    if (active) return lockBodyScroll({ pauseMotion: false });
  }, [active]);
}
