import type { ReactNode } from "react";
import { RootShell } from "@/components/layout/RootShell";
import "@/app/globals.css";

export { viewport } from "@/lib/viewport";

export default function Layout({ children }: { children: ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>;
}
