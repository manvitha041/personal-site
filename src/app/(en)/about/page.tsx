import { AboutPage } from "@/components/Pages";
import { UI } from "@/content/content";
import { pageMetadata } from "@/content/metadata";

export const metadata = pageMetadata("en", "/about", UI.en.aboutTitle);

export default function Page() {
  return <AboutPage lang="en" />;
}
