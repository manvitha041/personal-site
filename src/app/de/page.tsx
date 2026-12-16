import { HomePage } from "@/components/Pages";
import { pageMetadata } from "@/content/metadata";

export const metadata = pageMetadata("de", "/");

export default function Page() {
  return <HomePage lang="de" />;
}
