"use client";

import { useState, type CSSProperties, type PointerEvent } from "react";
import { PLANS_CONTENT } from "@/lib/content";
import { ActionLink } from "./ActionLink";

// Flips the new text into place, only when the value actually changes
function Flip({ value, delay = 0 }: { value: string | number; delay?: number }) {
  return (
    <span className="inline-block [perspective:400px]">
      <span
        key={value}
        className="inline-block origin-center transition duration-1000 ease-[cubic-bezier(.2,1.3,.4,1)] starting:opacity-0 starting:[transform:rotateX(-100deg)] motion-reduce:transition-none"
        style={{ transitionDelay: `${delay}ms` }}
      >
        {value}
      </span>
    </span>
  );
}

export function Plans() {
  const { plans, heading } = PLANS_CONTENT;
  const [index, setIndex] = useState<number>(PLANS_CONTENT.defaultIndex);
  const [week, setWeek] = useState(0); // 0 = whole month
  const [post, setPost] = useState<number | null>(null);
  const [compare, setCompare] = useState(false);

  const plan = plans[index];
  const perWeek = plan.posts / 4;
  const weekOf = (i: number) => Math.floor(i / perWeek) + 1;
  // spread reels evenly through the month
  const isReel = (i: number) =>
    Math.floor(((i + 1) * plan.reels) / plan.posts) >
    Math.floor((i * plan.reels) / plan.posts);

  const choose = (i: number) => {
    setIndex(i);
    setPost(null);
  };

  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 14}deg`);
    e.currentTarget.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 10}deg`);
  };
  const untilt = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.removeProperty("--rx");
    e.currentTarget.style.removeProperty("--ry");
  };

  return (
    <section id="plans" className="mx-auto w-full max-w-5xl overflow-x-clip px-4 py-14 md:px-5 md:py-24">
      <h2>{heading}</h2>
      <p className="mx-auto mt-3 text-center">Drag the dial. Watch your feed fill up.</p>

      <div className="mx-auto mt-10 max-w-md">
        <input
          type="range"
          min={0}
          max={plans.length - 1}
          value={index}
          onChange={(e) => choose(Number(e.target.value))}
          aria-label="Choose a plan"
          aria-valuetext={plan.name}
          className="h-11 w-full cursor-grab touch-pan-y appearance-none rounded-full bg-[linear-gradient(90deg,#bba8d8_var(--fill),#bba8d830_var(--fill))] bg-[length:100%_10px] bg-center bg-no-repeat [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:size-8 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-0 [&::-webkit-slider-thumb]:bg-[#f4ebdc] [&::-webkit-slider-thumb]:shadow-[0_0_0_6px_#bba8d855,0_0_24px_#bba8d8] [&::-moz-range-thumb]:size-8 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-[#f4ebdc] [&::-moz-range-thumb]:shadow-[0_0_0_6px_#bba8d855,0_0_24px_#bba8d8]"
          style={{ "--fill": `${(index / (plans.length - 1)) * 100}%` } as CSSProperties}
        />
        <div className="flex justify-between">
          {plans.map((p, i) => (
            <button
              key={p.name}
              type="button"
              aria-pressed={i === index}
              onClick={() => choose(i)}
              className={`min-h-11 cursor-pointer font-bold transition ${i === index ? "scale-110 text-[var(--lav)]" : "opacity-50 hover:opacity-100"}`}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 items-center gap-10 md:mt-12 md:grid-cols-2 md:gap-12">
        <div className="mx-auto w-full max-w-[22rem] rounded-[2.5rem] border-2 border-[#f4ebdc] bg-[#10152d] p-3 sm:rounded-[3rem] sm:p-4 shadow-[0_30px_70px_#0008,0_0_40px_#9d7bff44] transition-transform [transform:perspective(900px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] motion-reduce:[transform:none]" onPointerMove={tilt} onPointerLeave={untilt}>
          <div className="mb-3 flex justify-center gap-1" role="group" aria-label="Show a week">
            {["All", "W1", "W2", "W3", "W4"].map((label, w) => (
              <button
                key={label}
                type="button"
                aria-pressed={week === w}
                onClick={() => setWeek(w)}
                className={`min-h-11 min-w-11 cursor-pointer rounded-full px-2 sm:px-3 text-sm transition ${week === w ? "bg-[var(--ink)] text-[var(--bg)]" : "hover:bg-white/10"}`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="relative">
            <div className="grid grid-cols-6 gap-1.5">
              {Array.from({ length: Math.max(...plans.map((p) => p.posts)) }, (_, i) => (
                <span
                  key={i}
                  className={`grid transition duration-1000 ease-[cubic-bezier(.2,1.4,.4,1)] motion-reduce:transition-none ${i < plan.posts ? "scale-100 opacity-100 rotate-y-0" : "pointer-events-none scale-0 opacity-0 rotate-y-180"}`}
                  style={{ transitionDelay: `${i * 45}ms` }}
                >
                  <button
                    type="button"
                    disabled={i >= plan.posts}
                    onClick={() => setPost(i)}
                    aria-label={`${isReel(i) ? "Reel" : "Post"} ${i + 1}, week ${weekOf(i)}`}
                    className={`aspect-[3/4] cursor-pointer rounded-t-full rounded-b-md font-bold text-[#0b1024] transition hover:-translate-y-1 hover:shadow-[0_0_16px_#fff] focus-visible:-translate-y-1 ${isReel(i) ? "bg-gradient-to-br from-[#d9c9f5] to-[#8d78bd]" : "bg-[#f4ebdc]"} ${week && weekOf(i) !== week ? "opacity-20" : ""}`}
                  >
                    <Flip value={isReel(i) ? "▶\uFE0E" : i + 1} delay={i * 45} />
                  </button>
                </span>
              ))}
            </div>

            {post !== null && (
              <button type="button" className="absolute inset-0 flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-t-[10rem] rounded-b-3xl bg-gradient-to-br from-[#4b3f7a] to-[#181e3d] transition duration-300 starting:scale-75 starting:opacity-0 motion-reduce:transition-none" onClick={() => setPost(null)}>
                <span className="text-5xl">{isReel(post) ? "▶\uFE0E" : "✦"}</span>
                <strong className="text-2xl">
                  {isReel(post) ? "Reel" : "Post"} {post + 1}
                </strong>
                <span>Week {weekOf(post)} of your month</span>
                <span className="text-sm opacity-70">Tap to close</span>
              </button>
            )}
          </div>
        </div>

        <div className="transition duration-500 starting:opacity-0 starting:translate-y-3 motion-reduce:transition-none" aria-live="polite">
          <h3 className="text-4xl font-extrabold md:text-5xl"><Flip value={plan.name} /></h3>
          <p className="mt-1 text-2xl font-bold text-[var(--lav)]"><Flip value={plan.price} delay={120} /></p>
          <dl className="my-6 grid grid-cols-3 gap-3 text-center">
            {[
              ["a month", plan.posts],
              ["a week", perWeek],
              ["reels", plan.reels],
            ].map(([label, value]) => (
              <div key={label} className="flex flex-col-reverse rounded-2xl border border-white/15 p-3">
                <dt className="text-sm">{label}</dt>
                <dd className="text-4xl font-extrabold text-[var(--lav)]"><Flip value={value} delay={220} /></dd>
              </div>
            ))}
          </dl>
          <ul className="mb-6">
            {plan.features.map((f, i) => (
              <li
                key={i}
                className="border-b border-white/15 py-2.5 transition hover:translate-x-1.5"
              >
                <Flip value={f} delay={350 + i * 180} />
              </li>
            ))}
          </ul>
          <ActionLink formKey="client" className="btn" id="pbtn">
            Ask about <Flip value={plan.name} delay={450} />
          </ActionLink>
        </div>
      </div>

      <div className="flex justify-center pt-14">
        <button type="button" className="btn alt cursor-pointer" aria-expanded={compare} onClick={() => setCompare(!compare)}>
          {compare ? "Hide comparison" : "Compare all plans"}
        </button>
      </div>

      <div
        inert={!compare}
        className={`grid grid-cols-1 transition-[grid-template-rows,opacity] duration-700 ease-in-out motion-reduce:transition-none ${compare ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="pt-10">
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#141936]">
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 bg-[#bba8d826] transition-transform duration-300 motion-reduce:transition-none"
                style={{ width: `${100 / plans.length}%`, transform: `translateX(${index * 100}%)` }}
              />
              <table className="relative w-full table-fixed border-collapse text-center text-sm sm:text-base">
                <caption className="sr-only">Comparison of all plans</caption>
                <thead>
                  <tr>
                    {plans.map((p, i) => (
                      <th key={p.name} scope="col" className="p-2 sm:p-4">
                        <button
                          type="button"
                          aria-pressed={i === index}
                          onClick={() => choose(i)}
                          className={`min-h-12 w-full cursor-pointer rounded-full border font-bold transition sm:text-xl ${i === index ? "border-[#f4ebdc] bg-[#f4ebdc] text-[#0b1024]" : "border-white/20 hover:border-[#bba8d8]"}`}
                        >
                          {p.name}
                        </button>
                      </th>
                    ))}
                  </tr>
                </thead>
                {(
                  [
                    ["Price", (p) => p.price],
                    ["Posts & reels", (p) => `${p.posts - p.reels} posts + ${p.reels} reels`],
                    ["Stories", (p) => p.stories],
                    ["Platforms", (p) => p.platforms],
                    ["Check-ins & shoots", (p) => p.support],
                    ["Website", (p) => p.website],
                  ] as [string, (p: (typeof plans)[number]) => string | number][]
                ).map(([label, value]) => (
                  <tbody key={label} className="border-t border-white/10">
                    <tr>
                      <th scope="rowgroup" colSpan={plans.length} className="px-3 pt-5 pb-1 text-xs font-semibold tracking-widest text-[#bba8d8] uppercase">
                        {label}
                      </th>
                    </tr>
                    <tr>
                      {plans.map((p, i) => (
                        <td key={p.name} className={`px-2 pt-1 pb-5 align-top leading-snug sm:px-4 ${i === index ? "font-semibold" : "opacity-75"}`}>
                          {value(p)}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                ))}
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}