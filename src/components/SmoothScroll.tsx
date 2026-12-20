"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export default function SmoothScroll({
  children,
  isBooting = false,
}: {
  children: React.ReactNode;
  isBooting?: boolean;
}) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 0.75,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 1.0,
      infinite: false,
    });

    lenisRef.current = lenis;
    window.__lenis = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const handleAnchorClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      const target = (e.target as HTMLElement).closest("a");
      if (!target) return;
      const href = target.getAttribute("href");
      if (href && href.startsWith("#") && href.length > 1) {
        const element = document.querySelector(href);
        if (element) {
          e.preventDefault();
          const navH =
            parseFloat(
              getComputedStyle(document.documentElement).getPropertyValue("--nav-h")
            ) || 68;
          const targetTop =
            href === "#home"
              ? 0
              : Math.max(
                  0,
                  element.getBoundingClientRect().top + window.scrollY - navH
                );
          lenis.scrollTo(targetTop, { duration: 0.45 });
          if (window.history.pushState) {
            window.history.pushState(null, "", href);
          }
        }
      } else if (href === "#") {
        e.preventDefault();
        lenis.scrollTo(0, { duration: 0.45 });
      }
    };

    document.addEventListener("click", handleAnchorClick);

    if (window.location.hash) {
      const initialElement = document.querySelector(window.location.hash);
      if (initialElement) {
        setTimeout(() => {
          lenis.scrollTo(initialElement as HTMLElement, { duration: 0.5, offset: 0 });
        }, 120);
      }
    }

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("click", handleAnchorClick);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  useEffect(() => {
    if (lenisRef.current) {
      if (isBooting) lenisRef.current.stop();
      else lenisRef.current.start();
    }
  }, [isBooting]);

  return <>{children}</>;
}
