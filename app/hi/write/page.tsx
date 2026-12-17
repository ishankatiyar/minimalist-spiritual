import { WritePage } from "@/components/pages/WritePage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("hi", "write");

export default function Page() {
  return <WritePage locale="hi" />;
}
