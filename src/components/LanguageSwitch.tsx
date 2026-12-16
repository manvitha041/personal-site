"use client";

import Link from "next/link";
import { UI } from "@/content/content";
import { otherLang, type Lang } from "@/content/site";

const KEY = "language-choice";

/**
 * Links to the twin URL and remembers the Language choice client-side (ADR 0001).
 * It never redirects: a URL always shows its own language, so shared links
 * and search results behave the same for everyone (ADR 0002).
 */
export function LanguageSwitch({ lang, twinHref, className }: { lang: Lang; twinHref: string; className?: string }) {
  const other = otherLang(lang);
  return (
    <Link href={twinHref} hrefLang={other} lang={other} onClick={() => localStorage.setItem(KEY, other)} className={className}>
      {UI[lang].switchTo}
    </Link>
  );
}
