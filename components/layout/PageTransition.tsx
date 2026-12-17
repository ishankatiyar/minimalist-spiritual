import type { ReactNode } from "react";

/** A plain CSS fade, so pages still appear if JavaScript never loads. */
export function PageTransition({ children }: { children: ReactNode }) {
  return <div className="flex flex-1 animate-arrive flex-col">{children}</div>;
}
