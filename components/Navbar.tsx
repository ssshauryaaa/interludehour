"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { NAV_CONTENT } from "@/lib/content";
import { ActionLink } from "./ActionLink";

const cta =
  "relative inline-flex min-h-11 items-center justify-center overflow-hidden rounded-full bg-[#f4ebdc] px-5 font-bold text-[#0b1024] transition hover:shadow-[0_0_24px_#bba8d8] active:scale-95 after:absolute after:inset-y-0 after:-left-2/3 after:w-1/2 after:-skew-x-12 after:bg-[#bba8d8]/60 after:transition-all after:duration-700 hover:after:left-[130%] motion-reduce:after:hidden";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const listRef = useRef<HTMLUListElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const [active, setActive] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [pill, setPill] = useState({ left: 0, width: 0 });

  const target = hover ?? active;

  // highlight position
  const movePill = useCallback(() => {
    const a = target === null ? null : linkRefs.current[target];
    setPill((p) => (a ? { left: a.offsetLeft, width: a.offsetWidth } : { left: p.left, width: 0 }));
  }, [target]);

  useEffect(() => {
    movePill();
    const list = listRef.current;
    if (!list) return;
    const ro = new ResizeObserver(movePill);
    ro.observe(list);
    return () => ro.disconnect();
  }, [movePill]);

  // active section, shrink and progress line
  useEffect(() => {
    const onScroll = () => {
      let current: number | null = null;
      NAV_CONTENT.links.forEach((item, i) => {
        if (pathname === "/plans") {
          if (item.href === "/plans") current = i;
          return;
        }
        const hash = item.href.indexOf("#");
        if (hash === -1) return;
        const section = document.querySelector(item.href.slice(hash));
        if (section && section.getBoundingClientRect().top < window.innerHeight * 0.45) current = i;
      });
      setActive(current);
      setScrolled(window.scrollY > 60);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (barRef.current) barRef.current.style.scale = `${max > 0 ? window.scrollY / max : 0} 1`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const goHome = () => {
    setOpen(false);
    if (pathname === "/") window.scrollTo({ top: 0, behavior: "smooth" });
    else router.push("/");
  };

  return (
    <header className="sticky top-0 z-50 h-[calc(env(safe-area-inset-top)+5.125rem)] px-3 pt-[calc(env(safe-area-inset-top)+0.75rem)] pb-2">
      <nav
        aria-label="Main"
        className={`relative mx-auto rounded-[1.75rem] border backdrop-blur-xl transition-all duration-500 starting:-translate-y-24 starting:opacity-0 motion-reduce:transition-none ${scrolled ? "max-w-3xl border-[#bba8d8]/50 bg-[#141936]/90 shadow-[0_10px_40px_#9d7bff44]" : "max-w-5xl border-white/10 bg-[#181e3d]/70 shadow-[0_10px_30px_#0006]"}`}
      >
        <div className="flex items-center justify-between gap-3 p-2 pl-4">
          {/* logo: the arch with its pause bars */}
          <button type="button" onClick={goHome} className="group flex min-h-11 cursor-pointer items-center gap-2.5">
            <span aria-hidden="true" className="flex h-8 w-7 items-end justify-center gap-1 rounded-t-full border-2 border-b-0 border-[#f4ebdc] pb-1.5 transition group-hover:border-[#bba8d8] group-hover:shadow-[0_0_14px_#bba8d8]">
              <i className="h-3 w-0.5 rounded bg-[#f4ebdc] transition-transform duration-300 group-hover:-translate-x-0.5" />
              <i className="h-3 w-0.5 rounded bg-[#f4ebdc] transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
            <strong className="text-lg font-extrabold text-[#f4ebdc]">{NAV_CONTENT.brand}</strong>
          </button>

          {/* desktop links */}
          <ul ref={listRef} className="relative hidden items-center md:flex" onPointerLeave={() => setHover(null)}>
            <li
              aria-hidden="true"
              className="absolute inset-y-0 rounded-full bg-[#bba8d8] shadow-[0_0_20px_#bba8d8aa] transition-all duration-500 ease-[cubic-bezier(.3,1.4,.5,1)] motion-reduce:transition-none"
              style={{ left: pill.left, width: pill.width }}
            />
            {NAV_CONTENT.links.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  ref={(el) => {
                    linkRefs.current[i] = el;
                  }}
                  aria-current={active === i ? "location" : undefined}
                  onPointerEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  onBlur={() => setHover(null)}
                  className={`relative block rounded-full px-4 py-2.5 font-semibold transition active:scale-90 ${target === i ? "text-[#0b1024]" : "text-[#f4ebdc]"}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <ActionLink formKey={NAV_CONTENT.cta.form} className={cta}>
              {NAV_CONTENT.cta.label}
            </ActionLink>
          </div>

          {/* mobile menu button */}
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className="relative size-11 shrink-0 cursor-pointer rounded-full border border-white/20 transition active:scale-90 md:hidden"
          >
            {[open ? "rotate-45" : "-translate-y-1.5", open ? "scale-x-0" : "", open ? "-rotate-45" : "translate-y-1.5"].map((c, i) => (
              <span key={i} className={`absolute top-1/2 left-1/2 -mt-px -ml-2.5 h-0.5 w-5 rounded bg-[#f4ebdc] transition duration-300 ${c}`} />
            ))}
          </button>
        </div>

        {/* mobile menu */}
        <div
          id="mobile-menu"
          inert={!open}
          className={`grid grid-cols-1 transition-[grid-template-rows,opacity] duration-500 motion-reduce:transition-none md:hidden ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        >
          <div className="min-h-0 overflow-hidden">
            <ul className="max-h-[70dvh] overflow-y-auto px-3 pt-1 pb-3">
              {NAV_CONTENT.links.map((item, i) => (
                <li
                  key={item.href}
                  style={{ transitionDelay: open ? `${100 + i * 70}ms` : "0ms" }}
                  className={`transition duration-500 motion-reduce:transition-none ${open ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0"}`}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-12 items-center justify-between border-b border-white/10 px-2 text-lg font-bold ${active === i ? "text-[#bba8d8]" : "text-[#f4ebdc]"}`}
                  >
                    {item.label}
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
              <li className="pt-3" onClick={() => setOpen(false)}>
                <ActionLink formKey={NAV_CONTENT.cta.form} className={`${cta} w-full`}>
                  {NAV_CONTENT.cta.label}
                </ActionLink>
              </li>
            </ul>
          </div>
        </div>

        {/* scroll progress */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-8 bottom-0 h-0.5">
          <span ref={barRef} style={{ scale: "0 1" }} className="block h-full origin-left rounded bg-gradient-to-r from-[#bba8d8] to-[#f4ebdc]" />
        </div>
      </nav>
    </header>
  );
}