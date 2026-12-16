/* eslint-disable @next/next/no-img-element -- static export, unoptimised images (ADR 0001) */
"use client";

import { useEffect, useRef, useState } from "react";
import type { Img } from "@/content/case-blocks";

/** Swipeable, snap-scrolling gallery with arrows (Glide-style). Three across on desktop, one at a time on phones. */
export function Carousel({ images }: { images: Img[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = useState(false);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const check = () => setScrollable(el.scrollWidth > el.clientWidth + 2);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  return (
    <div className={`carousel${scrollable ? " scrollable" : ""}`}>
      <button type="button" className="carousel-btn prev" aria-label="Previous images" onClick={() => go(-1)}>‹</button>
      <div className="carousel-track" ref={track}>
        {images.map((i) => (
          <div className="carousel-slide" key={i.src}>
            <img src={i.src} alt={i.alt} width={i.w} height={i.h} loading="lazy" data-zoom="" />
          </div>
        ))}
      </div>
      <button type="button" className="carousel-btn next" aria-label="Next images" onClick={() => go(1)}>›</button>
    </div>
  );
}
