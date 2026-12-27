"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { FOUNDERS_CONTENT } from "@/lib/content";
import { ActionLink } from "./ActionLink";

function LinkedInIcon() {
  return (
    <svg
      fill="currentColor"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 448 512"
    >
      <path
        fill="currentColor"
        d="M416 32L31.9 32C14.3 32 0 46.5 0 64.3L0 447.7C0 465.5 14.3 480 31.9 480L416 480c17.6 0 32-14.5 32-32.3l0-383.4C448 46.5 433.6 32 416 32zM135.4 416l-66.4 0 0-213.8 66.5 0 0 213.8-.1 0zM102.2 96a38.5 38.5 0 1 1 0 77 38.5 38.5 0 1 1 0-77zM384.3 416l-66.4 0 0-104c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9l0 105.8-66.4 0 0-213.8 63.7 0 0 29.2 .9 0c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9l0 117.2z"
      />
    </svg>
  );
}

export function Founders() {
  const rowRefs = useRef<(HTMLElement | null)[]>([]);
  const dialogRefs = useRef<(HTMLDialogElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const run = () => {
      rowRefs.current.forEach((row) => {
        if (!row) return;
        const p = Math.max(
          0,
          Math.min(
            1,
            (window.innerHeight * 0.95 - row.getBoundingClientRect().top) /
              (window.innerHeight * 0.55)
          )
        );
        row.style.setProperty("--p", String(p));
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
    <>
      <section id="founders">
        <h2>{FOUNDERS_CONTENT.heading}</h2>
        <p className="lead">{FOUNDERS_CONTENT.lead}</p>
        {FOUNDERS_CONTENT.founders.map((founder, idx) => (
          <article
            key={founder.id}
            className="fr"
            ref={(el) => {
              rowRefs.current[idx] = el;
            }}
          >
            <div className="pic">
              <Image
                src={founder.imageSrc}
                alt={founder.name}
                width={640}
                height={800}
              />
            </div>
            <div className="who">
              <h3>{founder.name}</h3>
              <p>{founder.role}</p>
            </div>
            <div className="bio">
              <p className="mb-4 max-w-[44ch] leading-relaxed text-ink/90">
                {founder.bio}
              </p>
              <button
                type="button"
                className="btn more"
                onClick={() => dialogRefs.current[idx]?.showModal()}
              >
                {founder.buttonLabel}
              </button>
              <ActionLink formKey={founder.linkedinKey} className="btn li">
                <LinkedInIcon />
                View LinkedIn
              </ActionLink>
            </div>
          </article>
        ))}
      </section>

      {FOUNDERS_CONTENT.founders.map((founder, idx) => (
        <dialog
          key={founder.id}
          id={founder.id}
          aria-labelledby={`t${idx + 1}`}
          ref={(el) => {
            dialogRefs.current[idx] = el;
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              e.currentTarget.close();
            }
          }}
        >
          <button
            type="button"
            className="x"
            aria-label="Close"
            onClick={() => dialogRefs.current[idx]?.close()}
          >
            ✕
          </button>
          <h3 id={`t${idx + 1}`}>{founder.name}</h3>
          <p className="role">{founder.role}</p>
          <p>{founder.bio}</p>
        </dialog>
      ))}
    </>
  );
}
