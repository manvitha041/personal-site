/* eslint-disable @next/next/no-img-element -- static export, unoptimised images (ADR 0001) */
"use client";

import { useEffect, useState } from "react";

/** Click-to-zoom for any `img[data-zoom]` on the page (Old site: medium-zoom). Esc or a click closes it. */
export function ZoomLayer() {
  const [img, setImg] = useState<{ src: string; alt: string } | null>(null);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest?.("img[data-zoom]") as HTMLImageElement | null;
      if (el) setImg({ src: el.currentSrc || el.src, alt: el.alt });
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setImg(null);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("click", onClick); document.removeEventListener("keydown", onKey); };
  }, []);
  if (!img) return null;
  return (
    <div className="zoom-layer" role="dialog" aria-modal="true" aria-label={img.alt} onClick={() => setImg(null)}>
      <img src={img.src} alt={img.alt} />
    </div>
  );
}
