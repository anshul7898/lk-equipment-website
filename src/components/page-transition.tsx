"use client";

import { usePathname } from "next/navigation";
import { ViewTransition, type ReactNode } from "react";

/**
 * Cross-fades between pages on in-site navigation (links, not the browser's
 * Back button). Keyed by path, so each page enters and the previous one exits;
 * updates within a page (forms, filters) never animate the whole page.
 * Browsers without view transitions simply swap the page, as before.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <ViewTransition key={pathname} enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  );
}
