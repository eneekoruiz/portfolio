"use client";

import { ThemeProvider, useTheme } from "next-themes";
import { useEffect, type ComponentProps } from "react";

/** The browser's own bars take the colour of the page. */
function BrowserBars() {
  const { resolvedTheme } = useTheme();
  useEffect(() => {
    if (!resolvedTheme) return;
    const page = getComputedStyle(document.documentElement).getPropertyValue("--page").trim();
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", page);
  }, [resolvedTheme]);
  return null;
}

export function ClientThemeProvider({ children, ...props }: ComponentProps<typeof ThemeProvider>) {
  return (
    <ThemeProvider {...props}>
      <BrowserBars />
      {children}
    </ThemeProvider>
  );
}
