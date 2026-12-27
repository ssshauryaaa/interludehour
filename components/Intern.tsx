"use client";

import { useEffect, useRef, type CSSProperties, type PointerEvent } from "react";
import { INTERN_CONTENT } from "@/lib/content";
import { ActionLink } from "./ActionLink";

const INTERN_ICONS = [
  <>
    <path
      pathLength={1}
      d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11v1h6v-1a6 6 0 0 0-3-11z"
    />
  </>,
  <>
    <rect pathLength={1} x="3" y="5" width="18" height="14" rx="3" />
    <path pathLength={1} d="M10 9l5 3-5 3z" />
  </>,
  <>
    <path pathLength={1} d="M4 20l4-1L20 7l-3-3L5 16zM14 7l3 3" />
  </>,
  <>
    <path pathLength={1} d="M4 5h16v11H10l-5 4v-4H4zM8 10h8" />
  </>,
];

export function Intern() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const run = () => {
      const cards = cardRefs.current;
      cards.forEach((c, i) => {
        const n = cards[i + 1];
        if (!c || !n) return;
        const a = c.getBoundingClientRect();
        const k = Math.max(
          0,
          Math.min(1, (a.bottom - n.getBoundingClientRect().top) / a.height)
        );
        c.style.scale = String(1 - k * 0.06);
        c.style.filter = `brightness(${1 - k * 0.45})`;
      });
    };

    window.addEventListener("scroll", run, { passive: true });
    run();

    return () => {
      window.removeEventListener("scroll", run);
    };
  }, []);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <div className="band" id="join">
      <section>
        <div className="side">
          <h2>
            {INTERN_CONTENT.headingPrefix}{" "}
            <em>{INTERN_CONTENT.headingEmphasis}</em>
          </h2>
          <p>{INTERN_CONTENT.subtitle}</p>
          <ActionLink formKey={INTERN_CONTENT.cta.form} className="btn">
            {INTERN_CONTENT.cta.label}
          </ActionLink>
        </div>
        <div className="g">
          {INTERN_CONTENT.roles.map((role, i) => (
            <div
              key={role.title}
              className="line"
              style={{ "--i": i } as CSSProperties}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              onPointerMove={handlePointerMove}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {INTERN_ICONS[i]}
              </svg>
              <h3>{role.title}</h3>
              <p>{role.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
