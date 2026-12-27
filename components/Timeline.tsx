"use client";

import { useEffect, useRef } from "react";
import { TIMELINE_CONTENT } from "@/lib/content";

export function Timeline() {
  const olRef = useRef<HTMLOListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const ol = olRef.current;
    if (!ol) return;

    const run = () => {
      const r = ol.getBoundingClientRect();
      const f = Math.max(0, Math.min(r.height, window.innerHeight * 0.6 - r.top));
      ol.style.setProperty("--f", `${f}px`);
      itemRefs.current.forEach((li) => {
        if (li) {
          li.classList.toggle("lit", f >= li.offsetTop + 40);
        }
      });
    };

    window.addEventListener("scroll", run, { passive: true });
    window.addEventListener("resize", run);
    run();

    return () => {
      window.removeEventListener("scroll", run);
      window.removeEventListener("resize", run);
    };
  }, []);

  return (
    <section>
      <h2>{TIMELINE_CONTENT.heading}</h2>
      <ol id="how" ref={olRef}>
        {TIMELINE_CONTENT.steps.map((step, i) => (
          <li
            key={i}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
          >
            {step}
          </li>
        ))}
      </ol>
    </section>
  );
}
