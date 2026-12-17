import { WritePage } from "@/components/pages/WritePage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "write");

export default function Page() {
  return <WritePage locale="en" />;
}
