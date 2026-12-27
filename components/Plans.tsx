"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { PLANS_CONTENT } from "@/lib/content";
import { ActionLink } from "./ActionLink";

export function Plans() {
  const [selectedIndex, setSelectedIndex] = useState(PLANS_CONTENT.defaultIndex);
  const [revealed, setRevealed] = useState(false);
  const tilesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = tilesRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
    };
  }, []);

  const activePlan = PLANS_CONTENT.plans[selectedIndex];
  const features = [
    ...(activePlan.reels ? [`Including ${activePlan.reels} reels`] : []),
    ...activePlan.features,
  ];

  return (
    <section id="plans">
      <h2>{PLANS_CONTENT.heading}</h2>
      <p>{PLANS_CONTENT.subtitle}</p>
      <div
        id="tabs"
        role="group"
        aria-label="Choose a plan"
        data-k={selectedIndex}
      >
        {PLANS_CONTENT.plans.map((plan, idx) => (
          <button
            key={plan.name}
            type="button"
            aria-pressed={selectedIndex === idx}
            onClick={() => {
              setSelectedIndex(idx);
              setRevealed(true);
            }}
          >
            <i aria-hidden="true" />
            {plan.name}
            <small>{plan.posts} posts</small>
          </button>
        ))}
      </div>
      <div className="stage2">
        <div className="month">
          <div id="tiles" ref={tilesRef} aria-hidden="true">
            {Array.from({ length: 24 }, (_, i) => {
              const isLit = revealed && i < activePlan.posts;
              const isReel =
                isLit && i >= activePlan.posts - activePlan.reels;
              const cls = [isLit ? "lit" : "", isReel ? "reel" : ""]
                .filter(Boolean)
                .join(" ");
              return (
                <span
                  key={i}
                  className={cls || undefined}
                  style={{ "--i": i } as CSSProperties}
                />
              );
            })}
          </div>
          <p className="key">
            <i />
            Post <i className="r" />
            Reel
          </p>
        </div>
        <div className="info" aria-live="polite">
          <h3 id="pname">{activePlan.name}</h3>
          <p>Price on request</p>
          <p className="count">
            <b id="pcount">{activePlan.posts}</b> posts a month
          </p>
          <ul id="plist">
            {features.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <ActionLink formKey="client" className="btn" id="pbtn">
            Ask about {activePlan.name}
          </ActionLink>
        </div>
      </div>
    </section>
  );
}
