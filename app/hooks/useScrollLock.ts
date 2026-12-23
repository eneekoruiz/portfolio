"use client";

import { useLayoutEffect } from "react";
import { lockScroll } from "../lib/scroll-lock";

/** Holds the page still while a menu or a dialog is open. */
export function useScrollLock(active: boolean) {
  useLayoutEffect(() => {
    if (active) return lockScroll();
  }, [active]);
}
