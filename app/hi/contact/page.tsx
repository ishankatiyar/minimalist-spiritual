import { ContactPage } from "@/components/pages/ContactPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("hi", "contact");

export default function Page() {
  return <ContactPage locale="hi" />;
}
