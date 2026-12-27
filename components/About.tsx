"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import { ABOUT_CONTENT } from "@/lib/content";

const ABOUT_ICONS = [
  <>
    <rect pathLength={1} x="3" y="5" width="18" height="16" rx="3" />
    <path pathLength={1} d="M3 10h18M8 3v4M16 3v4" />
  </>,
  <>
    <path pathLength={1} d="M3 10v4h4l9 5V5l-9 5H3zM19 9q2 3 0 6" />
  </>,
  <>
    <path
      pathLength={1}
      d="M12 20C-4 10 6-1 12 7c6-8 16 3 0 13z"
    />
  </>,
];

export function About() {
  const bandRef = useRef<HTMLDivElement>(null);
  const paragraphRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const wordRefs = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    const band = bandRef.current;
    if (!band) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm) {
      band.style.setProperty("--k", "1");
      return;
    }

    const run = () => {
      const r = band.getBoundingClientRect();
      const h = window.innerHeight;
      band.style.setProperty(
        "--s",
        String(Math.max(0, Math.min(1, (h - r.top) / (h + r.height))))
      );
      band.style.setProperty(
        "--k",
        String(Math.max(0, Math.min(1, (h * 0.7 - r.top - 90) / (h * 0.25))))
      );

      const firstP = paragraphRefs.current[0];
      const lastP = paragraphRefs.current[paragraphRefs.current.length - 1];
      if (!firstP || !lastP) return;

      const a = firstP.getBoundingClientRect().top;
      const b = lastP.getBoundingClientRect().bottom;
      const f = (h * 0.85 - a) / (b - a + h * 0.25);

      const words = wordRefs.current;
      words.forEach((w, i) => {
        if (w) {
          w.classList.toggle("lit", i < f * words.length);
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

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  let wordIndex = 0;

  return (
    <div className="band" id="about" ref={bandRef}>
      <section>
        <h2>
          {ABOUT_CONTENT.headingPrefix}{" "}
          <em>{ABOUT_CONTENT.headingEmphasis}</em>
        </h2>
        {ABOUT_CONTENT.paragraphs.map((text, pIdx) => {
          const tokens = text.split(" ");
          return (
            <p
              key={pIdx}
              ref={(el) => {
                paragraphRefs.current[pIdx] = el;
              }}
            >
              {tokens.map((word, wIdx) => {
                const idx = wordIndex++;
                return (
                  <span key={wIdx}>
                    <span
                      className="wd"
                      ref={(el) => {
                        if (el) wordRefs.current[idx] = el;
                      }}
                    >
                      {word}
                    </span>
                    {wIdx < tokens.length - 1 ? " " : ""}
                  </span>
                );
              })}
            </p>
          );
        })}
        <div className="g">
          {ABOUT_CONTENT.cards.map((card, i) => (
            <div
              key={card.title}
              className="line"
              onPointerMove={handlePointerMove}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {ABOUT_ICONS[i]}
              </svg>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
