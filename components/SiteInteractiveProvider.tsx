"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { TOAST_MESSAGE } from "@/lib/content";

interface ToastContextValue {
  showToast: () => void;
}

const ToastContext = createContext<ToastContextValue>({
  showToast: () => {},
});

export function useToast() {
  return useContext(ToastContext);
}

export function SiteInteractiveProvider({ children }: { children: ReactNode }) {
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback(() => {
    setToastVisible(true);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
      toastTimerRef.current = null;
    }, 2500);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const rippleTimers = new Set<number>();

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const btn = target?.closest(".btn, nav a") as HTMLElement | null;
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const span = document.createElement("span");
      span.className = "rip";
      span.style.left = `${e.clientX - rect.left}px`;
      span.style.top = `${e.clientY - rect.top}px`;
      btn.append(span);
      const timer = window.setTimeout(() => {
        span.remove();
        rippleTimers.delete(timer);
      }, 600);
      rippleTimers.add(timer);
    };

    document.addEventListener("pointerdown", onPointerDown);

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let io: IntersectionObserver | null = null;
    const tiltCleanups: Array<() => void> = [];

    if (!calm) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("hide");
            io?.unobserve(entry.target);
          }
        });
      });

      document
        .querySelectorAll("h2, .box, .line, ol li, .photo")
        .forEach((el) => {
          el.classList.add("hide");
          io?.observe(el);
        });

      document.querySelectorAll<HTMLElement>(".box, .line, ol li").forEach((el) => {
        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          el.style.setProperty(
            "--ry",
            `${((e.clientX - r.left) / r.width - 0.5) * 14}deg`
          );
          el.style.setProperty(
            "--rx",
            `${(0.5 - (e.clientY - r.top) / r.height) * 14}deg`
          );
        };
        const onLeave = () => {
          el.style.setProperty("--rx", "0deg");
          el.style.setProperty("--ry", "0deg");
        };
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
        tiltCleanups.push(() => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
        });
      });
    }

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      rippleTimers.forEach((timer) => window.clearTimeout(timer));
      rippleTimers.clear();
      io?.disconnect();
      tiltCleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div id="msg" role="status" hidden={!toastVisible}>
        {TOAST_MESSAGE}
      </div>
    </ToastContext.Provider>
  );
}
