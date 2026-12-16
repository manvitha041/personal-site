import { notFound } from "next/navigation";
import { CaseStudyPage } from "@/components/Pages";
import { CASE_STUDIES } from "@/content/content";
import { pageMetadata } from "@/content/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = CASE_STUDIES.find((c) => c.slug === slug);
  return pageMetadata("en", `/${slug}`, study?.title);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = CASE_STUDIES.find((c) => c.slug === slug);
  if (!study) notFound();
  return <CaseStudyPage lang="en" study={study} />;
}
