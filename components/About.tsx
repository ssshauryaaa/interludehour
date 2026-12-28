"use client";

import { useEffect, useRef, type CSSProperties, type PointerEvent } from "react";
import { ABOUT_CONTENT } from "@/lib/content";

const ICONS = [
  "M5 5h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2zM3 10h18M8 3v4M16 3v4",
  "M3 10v4h4l9 5V5l-9 5H3zM19 9q2 3 0 6",
  "M12 20C-4 10 6-1 12 7c6-8 16 3 0 13z",
];

const clamp = (n: number) => Math.max(0, Math.min(1, n));

export function About() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const words = [...root.querySelectorAll<HTMLElement>("[data-word]")];
    const text = root.querySelector<HTMLElement>("[data-text]");
    const cards = [...root.querySelectorAll<HTMLElement>("[data-card]")];
    let frame = 0;

    const run = () => {
      frame = 0;
      const h = window.innerHeight;
      const r = root.getBoundingClientRect();
      root.style.setProperty("--s", String(clamp((h - r.top) / (h + r.height))));
      root.style.setProperty("--k", String(clamp((h * 0.65 - r.top) / (h * 0.3))));
      if (text) {
        const t = text.getBoundingClientRect();
        const lit = clamp((h * 0.85 - t.top) / (t.height + h * 0.2)) * words.length;
        root.style.setProperty("--read", String(lit / Math.max(1, words.length)));
        words.forEach((w, i) => (w.style.opacity = i < lit ? "1" : "0.15"));
      }
      // stagger only when the cards sit side by side (Tailwind lg)
      const stagger = window.matchMedia("(min-width: 64rem)").matches ? 60 : 0;
      cards.forEach((c, i) => {
        const top = c.getBoundingClientRect().top;
        c.style.setProperty("--c", String(clamp((h * 0.98 - top - i * stagger) / (h * 0.4))));
      });
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(run);
    };

    run();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const move = (e: PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--x", `${x}px`);
    el.style.setProperty("--y", `${y}px`);
    if (e.pointerType !== "mouse") return;
    el.style.setProperty("--ry", `${(x / r.width - 0.5) * 16}deg`);
    el.style.setProperty("--rx", `${(0.5 - y / r.height) * 16}deg`);
  };
  const leave = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.removeProperty("--rx");
    e.currentTarget.style.removeProperty("--ry");
  };

  // huge outlined words that slide sideways as you scroll
  const band = (from: string) => (
    <div aria-hidden="true" className="pointer-events-none overflow-hidden whitespace-nowrap select-none">
      <div
        className="text-[min(18vw,11rem)] leading-none font-extrabold text-transparent uppercase [-webkit-text-stroke:1px_#bba8d855]"
        style={{ transform: from }}
      >
        {`${ABOUT_CONTENT.headingPrefix} ${ABOUT_CONTENT.headingEmphasis} ✦ `.repeat(3)}
      </div>
    </div>
  );

  return (
    <div id="about" ref={rootRef} className="relative overflow-x-clip bg-[#141936] py-8 md:py-12 text-[#f4ebdc]">
      {band("translateX(calc(var(--s, 0) * -45%))")}

      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 md:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
          <div className="min-w-0 self-start lg:sticky lg:top-32">
            <h2 className="!text-[clamp(2.25rem,12vw,3rem)] leading-none font-extrabold break-words md:!text-7xl">
              {ABOUT_CONTENT.headingPrefix}{" "}
              <em className="relative inline-block text-[#bba8d8] not-italic">
                {ABOUT_CONTENT.headingEmphasis}
                <span className="absolute top-1/2 left-0 h-1.5 w-full origin-left rounded bg-white shadow-[0_0_18px_#fff] [scale:var(--k,1)_1]" />
              </em>
            </h2>
            {/* reading progress */}
            <div aria-hidden="true" className="mt-8 h-1 w-40 rounded bg-white/10">
              <div className="h-full origin-left rounded bg-gradient-to-r from-[#bba8d8] to-white [scale:var(--read,1)_1]" />
            </div>
          </div>

          <div data-text className="space-y-5 md:space-y-7">
            {ABOUT_CONTENT.paragraphs.map((p, i) => (
              <p key={i} className="text-lg leading-relaxed md:text-2xl">
                {p.split(" ").map((word, j) => (
                  <span key={j}>
                    <span data-word className="transition duration-300 hover:text-[#bba8d8] hover:[text-shadow:0_0_16px_#bba8d8]">
                      {word}
                    </span>{" "}
                  </span>
                ))}
              </p>
            ))}
          </div>
        </div>

        <div className="mx-auto grid max-w-sm grid-cols-1 gap-6 pt-14 lg:max-w-none lg:grid-cols-3 lg:pt-24">
          {ABOUT_CONTENT.cards.map((card, i) => (
            // outer: rises and unfolds with scroll. inner: tilts with the pointer
            <div
              key={card.title}
              data-card
              className="[opacity:var(--c,1)] [transform:perspective(900px)_translateY(calc((1_-_var(--c,1))*90px))_rotateX(calc((1_-_var(--c,1))*45deg))]"
            >
              <article
                onPointerMove={move}
                onPointerLeave={leave}
                className="group relative h-full overflow-hidden rounded-t-[5rem] rounded-b-3xl sm:rounded-t-[7rem] p-[2px] transition-transform duration-200 [transform:perspective(800px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] hover:shadow-[0_30px_60px_#9d7bff55]"
              >
                {/* spinning light around the edge */}
                <span aria-hidden="true" className="absolute top-1/2 left-1/2 aspect-square w-[250%] -translate-1/2 bg-white/15 transition group-hover:animate-spin group-hover:bg-[conic-gradient(#bba8d8,#fff,#4b3f7a,#bba8d8)] group-hover:[animation-duration:3s] motion-reduce:animate-none" />
                <div className="relative h-full overflow-hidden rounded-t-[5rem] rounded-b-[1.4rem] bg-[#10152d] px-6 pt-12 pb-28 sm:rounded-t-[7rem] sm:px-7 sm:pt-14 lg:pb-32 text-center">
                  <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_var(--x,50%)_var(--y,0%),#bba8d855,transparent_55%)] opacity-0 transition duration-300 group-hover:opacity-100" />
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="relative mx-auto size-14 fill-none stroke-[#bba8d8] stroke-[1.5] transition duration-500 group-hover:scale-125 group-hover:-rotate-12 group-hover:stroke-white group-hover:drop-shadow-[0_0_10px_#bba8d8]">
                    <path d={ICONS[i % ICONS.length]} pathLength={1} strokeLinecap="round" strokeLinejoin="round" style={{ strokeDasharray: 1, strokeDashoffset: "calc(1 - var(--c, 1))" } as CSSProperties} />
                  </svg>
                  <h3 className="relative pt-6 text-2xl font-extrabold transition duration-300 group-hover:-translate-y-1">{card.title}</h3>
                  <p className="relative pt-3 opacity-80 transition group-hover:opacity-100">{card.description}</p>
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-4 text-7xl leading-none font-extrabold text-transparent transition duration-500 [-webkit-text-stroke:1px_#bba8d866] group-hover:-translate-y-1 group-hover:text-[#bba8d8]">
                    0{i + 1}
                  </span>
                </div>
              </article>
            </div>
          ))}
        </div>
      </section>

      {band("translateX(calc(var(--s, 0) * 45% - 45%))")}
    </div>
  );
}