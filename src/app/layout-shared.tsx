import "./globals.css";
import type { Lang } from "@/content/site";

export function Document({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang}>
      <body className="body-2">{children}</body>
    </html>
  );
}
