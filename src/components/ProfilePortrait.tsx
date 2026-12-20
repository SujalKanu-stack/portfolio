"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { withBase } from "@/lib/basePath";

export default function ProfilePortrait() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [canTilt, setCanTilt] = useState(false);

  useEffect(() => {
    const checkTiltSupport = () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const hasFinePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
      ).matches;
      const isDesktopWidth = window.innerWidth >= 768;
      setCanTilt(!prefersReducedMotion && hasFinePointer && isDesktopWidth);
    };

    checkTiltSupport();
    window.addEventListener("resize", checkTiltSupport, { passive: true });
    return () => window.removeEventListener("resize", checkTiltSupport);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotX = (0.5 - y) * 12;
    const rotY = (x - 0.5) * 12;
    setTilt({ x: rotX, y: rotY });
  };

  const handleMouseEnter = () => {
    if (canTilt) setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  const transformStyle =
    canTilt && isHovered
      ? `perspective(1000px) rotateX(${tilt.x.toFixed(2)}deg) rotateY(${tilt.y.toFixed(2)}deg) scale3d(1.03, 1.03, 1.03) translateZ(0)`
      : "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1) translateZ(0)";

  return (
    <figure className="m-0">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="group relative w-full aspect-[3/4] select-none"
        style={{
          transform: transformStyle,
          transition: isHovered
            ? "transform 0.12s ease-out"
            : "transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)",
          transformStyle: "preserve-3d",
        }}
      >
        <div
          className="portrait-tilt-surface"
          data-slot="hero"
          data-alt="Portrait of Sujal Kumar Kanu in Bengaluru"
        >
          <Image
            src={withBase("/profile.jpg")}
            alt="Sujal Kumar Kanu"
            fill
            sizes="(max-width: 640px) 200px, (max-width: 1024px) 260px, 390px"
            priority
            fetchPriority="high"
            className="object-cover object-[center_20%] transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-105"
          />

          {/* Subtle light sheen on hover matching original card feel */}
          <div
            data-keep
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-tr from-transparent via-[var(--color-sheen)] to-[var(--color-accent-subtle)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-[var(--ease-out)] pointer-events-none z-[2]"
          />
        </div>
      </div>

      <figcaption className="mt-[var(--space-md)] text-center lg:text-left text-[length:var(--text-sm)] text-[var(--color-muted)]">
        Bengaluru, Karnataka
      </figcaption>
    </figure>
  );
}
