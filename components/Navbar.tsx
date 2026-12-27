"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { NAV_CONTENT } from "@/lib/content";
import { ActionLink } from "./ActionLink";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const topRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const activeIndexRef = useRef<number | null>(null);
  const hoverIndexRef = useRef<number | null>(null);

  const movePill = useCallback(() => {
    const pill = pillRef.current;
    if (!pill) return;
    const targetIdx =
      hoverIndexRef.current !== null
        ? hoverIndexRef.current
        : activeIndexRef.current;

    if (targetIdx === null) {
      pill.style.width = "0";
      return;
    }

    const anchor = linkRefs.current[targetIdx];
    if (!anchor) {
      pill.style.width = "0";
      return;
    }

    pill.style.left = `${anchor.offsetLeft}px`;
    pill.style.top = `${anchor.offsetTop}px`;
    pill.style.width = `${anchor.offsetWidth}px`;
    pill.style.height = `${anchor.offsetHeight}px`;
  }, []);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
    hoverIndexRef.current = hoverIndex;
    movePill();
  }, [activeIndex, hoverIndex, movePill]);

  useEffect(() => {
    const handleScroll = () => {
      let current: number | null = null;

      if (pathname === "/plans") {
        current = NAV_CONTENT.links.findIndex((item) => item.href === "/plans");
        if (current === -1) current = null;
      } else {
        NAV_CONTENT.links.forEach((item, idx) => {
          const hashIndex = item.href.indexOf("#");
          if (hashIndex === -1) return;
          const selector = item.href.slice(hashIndex);
          const section = document.querySelector(selector);
          if (
            section &&
            section.getBoundingClientRect().top < window.innerHeight * 0.45
          ) {
            current = idx;
          }
        });
      }

      setActiveIndex(current);
      activeIndexRef.current = current;

      if (topRef.current) {
        topRef.current.classList.toggle("small", window.scrollY > 60);
      }

      if (barRef.current) {
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
        barRef.current.style.scale = `${progress} 1`;
      }

      movePill();
    };

    const nav = navRef.current;
    const onTransitionEnd = (e: TransitionEvent) => {
      if (e.target === nav) {
        movePill();
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    nav?.addEventListener("transitionend", onTransitionEnd);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      nav?.removeEventListener("transitionend", onTransitionEnd);
    };
  }, [movePill, pathname]);

  const highlightedIndex = hoverIndex !== null ? hoverIndex : activeIndex;

  return (
    <div className="top" ref={topRef}>
      <nav ref={navRef}>
        <strong
          onClick={() => {
            if (pathname === "/") {
              window.scrollTo({ top: 0 });
            } else {
              router.push("/");
            }
          }}
        >
          {NAV_CONTENT.brand}
        </strong>
        {NAV_CONTENT.links.map((item, idx) => (
          <Link
            key={item.href}
            href={item.href}
            ref={(el) => {
              linkRefs.current[idx] = el;
            }}
            className={highlightedIndex === idx ? "on" : undefined}
            onPointerEnter={() => setHoverIndex(idx)}
            onFocus={() => setHoverIndex(idx)}
            onPointerLeave={() => setHoverIndex(null)}
            onBlur={() => setHoverIndex(null)}
          >
            {item.label}
          </Link>
        ))}
        <ActionLink formKey={NAV_CONTENT.cta.form} className="btn">
          {NAV_CONTENT.cta.label}
        </ActionLink>
        <span id="pill" ref={pillRef} aria-hidden="true" />
        <span id="bar" ref={barRef} aria-hidden="true" />
      </nav>
    </div>
  );
}
