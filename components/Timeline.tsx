"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { TIMELINE_CONTENT } from "@/lib/content";

const pad = (n: number) => String(n).padStart(2, "0");

export function Timeline() {
  const olRef = useRef<HTMLOListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(-1);
  const total = TIMELINE_CONTENT.steps.length;

  useEffect(() => {
    const ol = olRef.current;
    if (!ol) return;
    let frame = 0;

    const run = () => {
      frame = 0;
      const r = ol.getBoundingClientRect();
      const f = Math.max(0, Math.min(r.height, window.innerHeight * 0.6 - r.top));
      ol.style.setProperty("--f", `${f}px`);
      let last = -1;
      itemRefs.current.forEach((li, i) => {
        if (!li) return;
        const lit = f >= li.offsetTop + 40; // 40 = centre of the node
        li.toggleAttribute("data-lit", lit);
        if (lit) last = i;
      });
      setActive(last);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(run);
    };

    ol.setAttribute("data-ready", ""); // dim unreached steps only once JS is running
    run();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // scroll so that the chosen node lands just above the fill line
  const jump = (i: number) => {
    const ol = olRef.current;
    const li = itemRefs.current[i];
    if (!ol || !li) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: window.scrollY + ol.getBoundingClientRect().top + li.offsetTop + 42 - window.innerHeight * 0.6,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  const spotlight = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <section id="how-it-works" className="relative overflow-x-clip bg-transparent px-4 py-12 text-[#f4ebdc] sm:px-8 md:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center !text-[clamp(2.25rem,9vw,4.5rem)] leading-none font-extrabold text-balance">
          {TIMELINE_CONTENT.heading}
        </h2>

        {/* sticky step picker */}
        <nav aria-label="Timeline steps" className="sticky top-20 z-20 mx-auto mt-8 w-fit max-w-full rounded-full border border-white/10 bg-[#10152d]/90 px-3 py-1 backdrop-blur">
          <div className="flex flex-wrap items-center justify-center">
            {TIMELINE_CONTENT.steps.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => jump(i)}
                aria-label={`Go to step ${i + 1}`}
                aria-current={i === active ? "step" : undefined}
                className="group/dot grid h-11 w-9 cursor-pointer sm:w-11 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-white"
              >
                <span className={`h-2.5 rounded-full transition-all duration-300 group-hover/dot:bg-white ${i === active ? "w-8 bg-white shadow-[0_0_12px_#bba8d8]" : i < active ? "w-2.5 bg-[#bba8d8]" : "w-2.5 bg-white/25"}`} />
              </button>
            ))}
            <span aria-hidden="true" className="px-2 text-sm font-bold sm:px-3 text-[#bba8d8] tabular-nums">
              {pad(active + 1)}/{pad(total)}
            </span>
          </div>
        </nav>

        <ol ref={olRef} className="group/list relative mt-8 space-y-5 md:mt-12 md:space-y-4">
          {/* rail, glowing fill and the light at its tip */}
          <span aria-hidden="true" className="absolute inset-y-0 left-5 w-0.5 -translate-x-1/2 rounded bg-white/10 md:left-1/2" />
          <span aria-hidden="true" className="absolute top-0 left-5 h-[var(--f,0px)] w-1 -translate-x-1/2 rounded bg-gradient-to-b from-[#4b3f7a] via-[#bba8d8] to-white shadow-[0_0_16px_#bba8d8] md:left-1/2" />
          <span aria-hidden="true" className="absolute top-[var(--f,0px)] left-5 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_20px_6px_#bba8d8] md:left-1/2" />

          {TIMELINE_CONTENT.steps.map((step, i) => {
            const right = i % 2 === 1;
            return (
              <li
                key={i}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                className="group relative pl-14 md:grid md:grid-cols-2 md:gap-24 md:pl-0"
              >
                <button
                  type="button"
                  onClick={() => jump(i)}
                  aria-label={`Go to step ${i + 1}`}
                  className="absolute top-5 left-0 z-10 grid size-10 md:top-4 md:size-12 cursor-pointer place-items-center rounded-full border-2 border-white/20 bg-[#10152d] text-sm font-extrabold transition duration-300 group-data-[lit]:scale-110 group-data-[lit]:border-white group-data-[lit]:bg-[#bba8d8] group-data-[lit]:text-[#10152d] group-data-[lit]:shadow-[0_0_24px_#bba8d8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:left-1/2 md:-translate-x-1/2"
                >
                  {pad(i + 1)}
                </button>

                {/* outer: slides in as the line reaches it. inner: hover lift + spotlight */}
                <div
                  className={`transition duration-500 group-data-[ready]/list:opacity-60 group-data-[lit]:!translate-x-0 group-data-[lit]:!opacity-100 hover:!opacity-100 motion-reduce:transition-none ${right
                      ? "md:col-start-2 motion-safe:group-data-[ready]/list:translate-x-4"
                      : "md:text-right motion-safe:group-data-[ready]/list:translate-x-4 motion-safe:md:group-data-[ready]/list:-translate-x-4"
                    }`}
                >
                  <div onPointerMove={spotlight} className="group/card">
                    <div
                      className="relative md:min-h-32 overflow-hidden rounded-3xl border border-white/10 bg-[#10152d] p-5 pb-16 transition duration-300 group-data-[lit]:border-[#bba8d8]/60 group-hover/card:border-white/70 group-hover/card:shadow-[0_8px_24px_#9d7bff33] group-active/card:scale-[0.98] motion-safe:group-hover/card:-translate-y-1 md:p-8 md:pb-20"
                    >
                      <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_var(--x,50%)_var(--y,50%),#bba8d840,transparent_60%)] opacity-0 transition duration-300 group-hover/card:opacity-100" />
                      <span aria-hidden="true" className={`pointer-events-none absolute bottom-2 text-6xl md:text-7xl leading-none font-extrabold text-transparent transition duration-500 select-none [-webkit-text-stroke:1px_#bba8d844] group-hover/card:scale-110 group-hover/card:[-webkit-text-stroke-color:#bba8d8] ${right ? "right-4" : "right-4 md:right-auto md:left-4"}`}>
                        {pad(i + 1)}
                      </span>
                      <div className="relative text-lg leading-relaxed font-medium md:text-xl">{step}</div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}