"use client";

import { Download, FileText } from "lucide-react";

export default function HeroClient({
  hasResume,
  resumePath,
  socials,
}: {
  hasResume: boolean;
  resumePath: string;
  socials: { github: string; linkedin: string; email: string };
}) {
  const handleScrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById("projects");
    if (target) {
      const navH =
        parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue("--nav-h")
        ) || 68;
      const targetTop = Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - navH
      );
      if (window.__lenis) {
        window.__lenis.scrollTo(targetTop, { duration: 0.45 });
      } else {
        window.scrollTo({ top: targetTop, behavior: "smooth" });
      }
      if (window.history.pushState) {
        window.history.pushState(null, "", "#projects");
      }
    }
  };

  return (
    <div className="min-w-0 text-center lg:text-left">
      <h1 className="font-display text-[length:clamp(2.5rem,4.6vw+0.5rem,4.5rem)] font-normal leading-[1.06] tracking-[var(--tracking-display)] text-[var(--color-ink)] mb-[var(--space-md)] max-w-[16ch] mx-auto lg:mx-0">
        Sujal Kumar Kanu
      </h1>

      <p className="lead text-[var(--color-ink-2)] mb-[var(--space-xl)] max-w-[44ch] mx-auto lg:mx-0">
        Third-year Computer Science student in Bengaluru building full-stack web platforms, Solidity smart contracts, and applied generative AI systems.
      </p>

      <div className="flex flex-wrap items-center justify-center lg:justify-start gap-[var(--space-xs)] sm:gap-[var(--space-sm)] mb-[var(--space-lg)]">
        <a
          href="#projects"
          onClick={handleScrollToProjects}
          className="btn-studio btn-studio-primary px-[var(--space-md)] sm:px-[var(--space-lg)] text-[length:var(--text-sm)] sm:text-[length:var(--text-md)]"
        >
          View my work
        </a>

        {hasResume ? (
          <>
            <a
              href={resumePath}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View resume in new tab"
              className="btn-studio px-[var(--space-md)] sm:px-[var(--space-lg)] text-[length:var(--text-sm)] sm:text-[length:var(--text-md)]"
            >
              <FileText size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Resume</span>
            </a>
            <a
              href={resumePath}
              download="Sujal_Kumar_Kanu_Resume_2026.pdf"
              aria-label="Download resume PDF"
              title="Download resume PDF"
              className="btn-studio btn-studio-icon"
            >
              <Download size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </>
        ) : (
          <button type="button" disabled className="btn-studio">
            <FileText size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Resume unavailable</span>
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-center lg:justify-start gap-[var(--space-lg)] text-[length:var(--text-sm)] font-medium text-[var(--color-ink-2)]">
        <a
          href={socials.github}
          target="_blank"
          rel="noreferrer"
          className="link-editorial"
        >
          GitHub
        </a>
        <a
          href={socials.linkedin}
          target="_blank"
          rel="noreferrer"
          className="link-editorial"
        >
          LinkedIn
        </a>
        <a href={`mailto:${socials.email}`} className="link-editorial">
          {socials.email}
        </a>
      </div>
    </div>
  );
}
