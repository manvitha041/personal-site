import { HomePage } from "@/components/Pages";
import { pageMetadata } from "@/content/metadata";

export const metadata = pageMetadata("en", "/");

export default function Page() {
  return <HomePage lang="en" />;
}
