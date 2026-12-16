import { AboutPage } from "@/components/Pages";
import { UI } from "@/content/content";
import { pageMetadata } from "@/content/metadata";

export const metadata = pageMetadata("de", "/about", UI.de.aboutTitle);

export default function Page() {
  return <AboutPage lang="de" />;
}
